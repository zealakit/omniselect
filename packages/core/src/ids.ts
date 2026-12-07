import { createId } from "@zealakit/ui-engine";

export type Ids = {
  root: string;
  label: string;
  trigger: string;
  input: string;
  listbox: string;
  item: (key: string) => string;
  group: (id: string) => string;
  groupLabel: (id: string) => string;
};

/** Make a key safe for `id` / `aria-activedescendant` (no spaces, `%`, or lone surrogates). */
export function encodeKey(key: string): string {
  if (!/[\uD800-\uDFFF]/.test(key)) {
    return encodeURIComponent(key).replaceAll("_", "_5F").replaceAll("%", "_");
  }
  let out = "";
  for (let i = 0; i < key.length; i += 1) {
    const code = key.charCodeAt(i);
    if (code >= 0xd800 && code <= 0xdbff) {
      const next = i + 1 < key.length ? key.charCodeAt(i + 1) : 0;
      if (next >= 0xdc00 && next <= 0xdfff) {
        out += encodeURIComponent(key.slice(i, i + 2)).replaceAll("%", "_");
        i += 1;
        continue;
      }
      out += `_u${code.toString(16).toUpperCase()}`;
      continue;
    }
    if (code >= 0xdc00 && code <= 0xdfff) {
      out += `_u${code.toString(16).toUpperCase()}`;
      continue;
    }
    const ch = key.charAt(i);
    out += ch === "_" ? "_5F" : encodeURIComponent(ch).replaceAll("%", "_");
  }
  return out;
}

export function createIds(rootId: string): Ids {
  return {
    root: rootId,
    label: `${rootId}-label`,
    trigger: `${rootId}-trigger`,
    input: `${rootId}-input`,
    listbox: `${rootId}-listbox`,
    item: (key) => `${rootId}-item-${encodeKey(key)}`,
    group: (id) => `${rootId}-group-${encodeKey(id)}`,
    groupLabel: (id) => `${rootId}-group-${encodeKey(id)}-label`,
  };
}

/**
 * Id source for adapters without a framework id primitive.
 *
 * X11: the engine owns the one page-wide counter, so ids never collide with
 * another Zealakit package or with a second bundled copy of Core. The format is
 * `zealakit-<prefix>-<n>`; framework adapters keep their own `useId()` for SSR.
 */
export function nextId(prefix = "omniselect"): string {
  return createId(prefix);
}
