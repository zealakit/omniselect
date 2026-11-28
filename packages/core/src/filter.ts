export type FilterItem<T> = { value: T; textValue: string };

/** Return `true` to keep the item for `query`. */
export type FilterFn<T> = (item: FilterItem<T>, query: string) => boolean;

const MAX_NORMALIZE_CACHE = 2048;
const normalizeCache = new Map<string, string>();

/** NFD, strip combining marks, lowercase, trim (cached for repeated queries/items). */
export function normalize(text: string): string {
  const cached = normalizeCache.get(text);
  if (cached !== undefined) {
    return cached;
  }
  const normalized = text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLocaleLowerCase()
    .replace(/đ/g, "d")
    .trim();
  if (normalizeCache.size >= MAX_NORMALIZE_CACHE) {
    normalizeCache.clear();
  }
  normalizeCache.set(text, normalized);
  return normalized;
}

/** Diacritic- and case-insensitive "contains". An empty query matches all. */
export function defaultFilter<T>(item: FilterItem<T>, query: string): boolean {
  const needle = normalize(query);
  if (needle === "") {
    return true;
  }
  return normalize(item.textValue).includes(needle);
}
