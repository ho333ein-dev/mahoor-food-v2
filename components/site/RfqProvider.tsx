'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type RfqLine = {
  slug: string;
  name: string;
  image: string;
  divisionSlug: string;
  divisionName: string;
  quantity: string;
  packaging: string;
  notes: string;
};

type RfqContextValue = {
  lines: RfqLine[];
  ready: boolean;
  count: number;
  has: (slug: string) => boolean;
  add: (item: Omit<RfqLine, 'quantity' | 'packaging' | 'notes'>) => void;
  remove: (slug: string) => void;
  update: (slug: string, patch: Partial<Pick<RfqLine, 'quantity' | 'packaging' | 'notes'>>) => void;
  clear: () => void;
};

const RfqContext = createContext<RfqContextValue | null>(null);
const STORAGE_KEY = 'mahoor_rfq_v2';

export function RfqProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<RfqLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setLines(parsed);
      }
    } catch {
      // ignore malformed storage
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // storage may be unavailable
    }
  }, [lines, ready]);

  const add = useCallback((item: Omit<RfqLine, 'quantity' | 'packaging' | 'notes'>) => {
    setLines((current) => {
      if (current.some((l) => l.slug === item.slug)) return current;
      return [...current, { ...item, quantity: '', packaging: '', notes: '' }];
    });
  }, []);

  const remove = useCallback((slug: string) => {
    setLines((current) => current.filter((l) => l.slug !== slug));
  }, []);

  const update = useCallback((slug: string, patch: Partial<Pick<RfqLine, 'quantity' | 'packaging' | 'notes'>>) => {
    setLines((current) => current.map((l) => (l.slug === slug ? { ...l, ...patch } : l)));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<RfqContextValue>(
    () => ({
      lines,
      ready,
      count: lines.length,
      has: (slug: string) => lines.some((l) => l.slug === slug),
      add,
      remove,
      update,
      clear,
    }),
    [lines, ready, add, remove, update, clear],
  );

  return <RfqContext.Provider value={value}>{children}</RfqContext.Provider>;
}

export function useRfq() {
  const ctx = useContext(RfqContext);
  if (!ctx) throw new Error('useRfq must be used inside RfqProvider');
  return ctx;
}
