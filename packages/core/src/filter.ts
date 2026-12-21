export type FilterItem<T> = { value: T; textValue: string };

/** Return `true` to keep the item for `query`. */
export type FilterFn<T> = (item: FilterItem<T>, query: string) => boolean;

const MAX_NORMALIZE_CACHE = 2048;
const MAX_CACHED_TEXT_LEN = 256;
const normalizeCache = new Map<string, string>();

/** NFD, strip combining marks, lowercase, trim (browser-only cache; locale-safe in SSR). */
export function normalize(text: string, locale?: string): string {
  const useCache =
    typeof document !== "undefined" && locale === undefined && text.length <= MAX_CACHED_TEXT_LEN;
  if (useCache) {
    const cached = normalizeCache.get(text);
    if (cached !== undefined) {
      return cached;
    }
  }
  const nfd = text.normalize("NFD").replace(/\p{M}/gu, "");
  const lowered = locale ? nfd.toLocaleLowerCase(locale) : nfd.toLowerCase();
  const normalized = lowered.replace(/đ/g, "d").trim();
  if (useCache) {
    if (normalizeCache.size >= MAX_NORMALIZE_CACHE) {
      normalizeCache.clear();
    }
    normalizeCache.set(text, normalized);
  }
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
