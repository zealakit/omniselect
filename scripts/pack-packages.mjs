import { spawnSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, posix, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const output = join(root, "artifacts");
const packages = [
  "@zealakit/omniselect",
  "@zealakit/omniselect-vanilla",
  "@zealakit/omniselect-react",
  "@zealakit/omniselect-vue",
  "@zealakit/omniselect-svelte",
];

const DEPENDENCY_FIELDS = [
  "dependencies",
  "devDependencies",
  "peerDependencies",
  "optionalDependencies",
];

function walkFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walkFiles(full) : [full];
  });
}

function run(command, args, cwd) {
  const result = spawnSync(command, args, {
    cwd,
    encoding: "utf8",
    env: { ...process.env, COPYFILE_DISABLE: "1" },
  });
  if (result.status !== 0) {
    throw new Error(
      `Command failed (${result.status}): ${command} ${args.join(" ")}\n${result.stderr ?? ""}`,
    );
  }
  return result.stdout ?? "";
}

rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });

for (const name of packages) {
  const result = spawnSync("pnpm", ["--filter", name, "pack", "--pack-destination", output], {
    cwd: root,
    stdio: "inherit",
  });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

for (const file of readdirSync(output)) {
  if (!file.endsWith(".tgz")) {
    continue;
  }
  const tarball = join(output, file);
  const stage = mkdtempSync(join(tmpdir(), "omniselect-pack-"));
  try {
    run("tar", ["-xzf", tarball, "-C", stage], root);

    const manifestPath = join(stage, "package", "package.json");
    const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
    delete manifest.devDependencies;
    writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

    const files = walkFiles(join(stage, "package"))
      .filter((entry) => statSync(entry).isFile())
      .map((entry) => relative(stage, entry).split(sep).join(posix.sep))
      .sort();
    const listFile = join(stage, ".tar-files");
    writeFileSync(listFile, `${files.join("\n")}\n`);
    rmSync(tarball, { force: true });
    run("tar", ["-czf", tarball, "-C", stage, "-T", listFile], root);

    const listing = run("tar", ["-tzf", tarball], root)
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    for (const entry of listing) {
      if (entry.includes("dist/vendor/core")) {
        throw new Error(`${file}: unexpected dist/vendor/core entry (${entry})`);
      }
    }

    const packed = JSON.parse(run("tar", ["-xOzf", tarball, "package/package.json"], root));
    for (const field of DEPENDENCY_FIELDS) {
      for (const [dep, range] of Object.entries(packed[field] ?? {})) {
        if (typeof range === "string" && /^(?:workspace:|link:|file:)/.test(range)) {
          throw new Error(`${file}: packed ${field}.${dep} has unresolved range "${range}"`);
        }
      }
    }
    console.log(`verified ${file} (${listing.length} entries)`);
  } finally {
    rmSync(stage, { recursive: true, force: true });
  }
}
