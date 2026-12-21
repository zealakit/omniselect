import { defaultFilter, type FilterFn } from "./filter.js";

export type CollectionItem<T> = {
  key: string;
  value: T;
  textValue: string;
  disabled: boolean;
  groupId: string | null;
  /** Adapter-owned element or handle. Used only by `compare`. */
  node?: unknown;
};

export type CollectionOptions<T> = {
  /** Document-order comparator. Defaults to registration order. */
  compare?: (a: CollectionItem<T>, b: CollectionItem<T>) => number;
};

export type ItemInput<T> = {
  key: string;
  value: T;
  textValue: string;
  disabled?: boolean;
  groupId?: string | null;
  node?: unknown;
};

export type Collection<T> = {
  register: (item: ItemInput<T>) => () => void;
  update: (key: string, patch: Partial<Omit<ItemInput<T>, "key">>) => void;
  registerGroup: (id: string, options?: { disabled?: boolean }) => () => void;
  /** All registered items in document order, group-disabled cascaded. */
  items: () => CollectionItem<T>[];
  /** Items passing the current filter, in order. */
  visible: () => CollectionItem<T>[];
  /** Whether at least one item passes the current filter ($O(1)$ fast path, no sort). */
  hasVisible: () => boolean;
  /** Whether an item passes the current filter. */
  isVisible: (key: string) => boolean;
  /** Whether any item of a group passes the current filter. */
  groupHasVisible: (groupId: string) => boolean;
  get: (key: string) => CollectionItem<T> | undefined;
  /** Set the live query. `false` = manual mode (nothing is filtered out). */
  setFilter: (query: string, filter?: FilterFn<T> | false) => void;
  /** Label cache: survives unregister so closed lists still show labels. */
  labelOf: (key: string, fallback?: (() => string) | undefined) => string;
  /** Monotonic counter bumped on every structural or filter change. */
  version: () => number;
  subscribe: (listener: () => void) => () => void;
};

const MAX_LABEL_CACHE = 16_384;

export function createCollection<T>(options: CollectionOptions<T> = {}): Collection<T> {
  const entries = new Map<string, CollectionItem<T>>();
  const order = new Set<string>();
  const groups = new Map<string, { disabled: boolean }>();
  const labels = new Map<string, string>();
  const listeners = new Set<() => void>();
  let version = 0;
  let structureVersion = 0;
  let query = "";
  let filter: FilterFn<T> | false = defaultFilter;
  let structureCache: {
    sv: number;
    items: CollectionItem<T>[];
    byKey: Map<string, CollectionItem<T>>;
  } | null = null;
  let cache: {
    v: number;
    items: CollectionItem<T>[];
    visible: CollectionItem<T>[];
    byKey: Map<string, CollectionItem<T>>;
    visibleKeys: Set<string>;
    visibleGroups: Set<string>;
  } | null = null;

  const setLabel = (key: string, text: string): void => {
    if (labels.has(key)) {
      labels.delete(key);
    } else if (labels.size >= MAX_LABEL_CACHE) {
      const oldest = labels.keys().next().value;
      if (oldest !== undefined) {
        labels.delete(oldest);
      }
    }
    labels.set(key, text);
  };

  const withGroupDisabled = (item: CollectionItem<T>): CollectionItem<T> => {
    const groupDisabled = item.groupId !== null && groups.get(item.groupId)?.disabled === true;
    return groupDisabled && !item.disabled ? { ...item, disabled: true } : item;
  };

  const bump = (structural = true): void => {
    version += 1;
    cache = null;
    if (structural) {
      structureVersion += 1;
      structureCache = null;
    }
    for (const listener of [...listeners]) {
      listener();
    }
  };

  const resolveStructure = () => {
    if (structureCache && structureCache.sv === structureVersion) {
      return structureCache;
    }
    const base: CollectionItem<T>[] = [];
    for (const key of order) {
      const item = entries.get(key);
      if (item !== undefined) {
        base.push(withGroupDisabled(item));
      }
    }
    const compare = options.compare;
    const items = compare ? [...base].sort(compare) : base;
    const byKey = new Map<string, CollectionItem<T>>();
    for (const item of items) {
      byKey.set(item.key, item);
    }
    structureCache = { sv: structureVersion, items, byKey };
    return structureCache;
  };

  const resolve = () => {
    if (cache && cache.v === version) {
      return cache;
    }
    const { items, byKey } = resolveStructure();
    const visible: CollectionItem<T>[] = [];
    const visibleKeys = new Set<string>();
    const visibleGroups = new Set<string>();
    for (const item of items) {
      if (filter === false || (filter as FilterFn<T>)(item, query)) {
        visible.push(item);
        visibleKeys.add(item.key);
        if (item.groupId !== null) {
          visibleGroups.add(item.groupId);
        }
      }
    }
    cache = {
      v: version,
      items,
      visible,
      byKey,
      visibleKeys,
      visibleGroups,
    };
    return cache;
  };

  return {
    register(input) {
      const item: CollectionItem<T> = {
        key: input.key,
        value: input.value,
        textValue: input.textValue,
        disabled: input.disabled ?? false,
        groupId: input.groupId ?? null,
        node: input.node,
      };
      order.add(input.key);
      entries.set(input.key, item);
      setLabel(input.key, input.textValue);
      bump();
      return () => {
        if (entries.get(input.key) === item) {
          entries.delete(input.key);
          order.delete(input.key);
          bump();
        }
      };
    },
    update(key, patch) {
      const current = entries.get(key);
      if (!current) {
        return;
      }
      let changed = false;
      for (const [k, v] of Object.entries(patch)) {
        if (!Object.is(current[k as keyof CollectionItem<T>], v)) {
          changed = true;
          break;
        }
      }
      if (!changed) {
        return;
      }
      const next = { ...current, ...patch, key } as CollectionItem<T>;
      entries.set(key, next);
      if (patch.textValue !== undefined) {
        setLabel(key, patch.textValue);
      }
      bump();
    },
    registerGroup(id, groupOptions) {
      groups.set(id, { disabled: groupOptions?.disabled ?? false });
      bump();
      return () => {
        groups.delete(id);
        bump();
      };
    },
    items: () => resolve().items,
    visible: () => resolve().visible,
    hasVisible() {
      if (entries.size === 0) {
        return false;
      }
      if (filter === false) {
        return true;
      }
      if (cache && cache.v === version) {
        return cache.visible.length > 0;
      }
      for (const item of entries.values()) {
        if ((filter as FilterFn<T>)(withGroupDisabled(item), query)) {
          return true;
        }
      }
      return false;
    },
    isVisible(key) {
      if (cache && cache.v === version) {
        return cache.visibleKeys.has(key);
      }
      const item = entries.get(key);
      if (!item) {
        return false;
      }
      if (filter === false) {
        return true;
      }
      return (filter as FilterFn<T>)(withGroupDisabled(item), query);
    },
    groupHasVisible: (groupId) => resolve().visibleGroups.has(groupId),
    get(key) {
      if (cache && cache.v === version) {
        return cache.byKey.get(key);
      }
      const item = entries.get(key);
      return item ? withGroupDisabled(item) : undefined;
    },
    setFilter(nextQuery, nextFilter) {
      query = nextQuery;
      filter = nextFilter === undefined ? defaultFilter : nextFilter;
      bump(false);
    },
    labelOf: (key, fallback) => labels.get(key) ?? fallback?.() ?? key,
    version: () => version,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}
