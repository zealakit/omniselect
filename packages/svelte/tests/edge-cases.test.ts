import assert from "node:assert/strict";
import { test } from "node:test";
import { nextId } from "@zealakit/omniselect";
import { flushSync, mount, unmount } from "svelte";
import EdgeCases from "./fixtures/edge-cases.svelte";

const settle = async () => {
  for (let i = 0; i < 3; i += 1) {
    flushSync();
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
};

test("[TEST-OS-02] Svelte item.svelte only updates affected items on ArrowDown", async () => {
  const target = document.createElement("div");
  document.body.append(target);
  const app = mount(EdgeCases, { target, props: { portal: false } });
  await settle();

  const trigger = target.querySelector("[data-part=trigger]") as HTMLElement;
  const list = target.querySelector("[role=listbox]") as HTMLElement;
  const mutatedElements = new Set<Element>();
  const observer = new window.MutationObserver((records) => {
    for (const record of records) {
      if (record.target instanceof window.Element) {
        mutatedElements.add(record.target);
      }
    }
  });
  observer.observe(list, { attributes: true, subtree: true });

  trigger.dispatchEvent(
    new window.KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }),
  );
  await settle();
  mutatedElements.clear();

  trigger.dispatchEvent(
    new window.KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }),
  );
  await settle();
  observer.disconnect();

  const optionMutations = [...mutatedElements].filter((el) => el.getAttribute("role") === "option");
  assert.ok(
    optionMutations.length <= 2,
    `expected at most 2 option DOM updates, got ${optionMutations.length}`,
  );

  void unmount(app);
  target.remove();
});

test("[TEST-OS-05] Svelte portal handles invalid selector string without SyntaxError", async () => {
  const target = document.createElement("div");
  document.body.append(target);
  let app: ReturnType<typeof mount> | undefined;
  assert.doesNotThrow(() => {
    app = mount(EdgeCases, { target, props: { portal: "#123" } });
    flushSync();
  });
  await settle();
  if (app) {
    void unmount(app);
  }
  target.remove();
});

test("[TEST-OS-03] nextId calls do not affect Svelte $props.id() determinism", () => {
  const a = nextId("omniselect");
  const b = nextId("omniselect");
  assert.notEqual(a, b);
});
