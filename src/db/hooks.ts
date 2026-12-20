import { useCallback, useEffect, useState } from 'react';
import { getAll, getOne, subscribe, type StoreName, type StoreValue } from './db';

/** Live list of all records in a store; re-reads whenever the store changes. */
export function useCollection<S extends StoreName>(
  store: S,
  sort?: (a: StoreValue<S>, b: StoreValue<S>) => number,
): { items: StoreValue<S>[]; loading: boolean } {
  const [items, setItems] = useState<StoreValue<S>[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const all = await getAll(store);
    if (sort) all.sort(sort);
    setItems(all);
    setLoading(false);
    // sort is intentionally excluded: callers pass inline comparators.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [store]);

  useEffect(() => {
    load();
    return subscribe(store, load);
  }, [store, load]);

  return { items, loading };
}

/** Live single record by key. */
export function useRecord<S extends StoreName>(
  store: S,
  key: string,
): { value: StoreValue<S> | undefined; loading: boolean } {
  const [value, setValue] = useState<StoreValue<S> | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      const v = await getOne(store, key);
      if (alive) {
        setValue(v);
        setLoading(false);
      }
    };
    load();
    const unsub = subscribe(store, load);
    return () => {
      alive = false;
      unsub();
    };
  }, [store, key]);

  return { value, loading };
}

export const byDateDesc = <T extends { createdAt: string }>(a: T, b: T) => b.createdAt.localeCompare(a.createdAt);
