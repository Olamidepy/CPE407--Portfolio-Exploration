import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { SUPABASE_ANON_KEY, SUPABASE_URL, hasSupabase } from "@/lib/env";
import { DEFAULTS } from "./defaults";
import type { ContentKey, SiteContent } from "./types";

const CACHE = "adesoba-content-v1";

type Row = { key: string; value: unknown };

/** Saved rows override the defaults one key at a time; text overrides line by line. */
export function merge(rows: Row[]): SiteContent {
  const out: SiteContent = { ...DEFAULTS };
  for (const r of rows) {
    if (!(r.key in DEFAULTS) || r.value == null) continue;
    if (r.key === "text") out.text = { ...DEFAULTS.text, ...(r.value as Record<string, string>) };
    else (out as Record<string, unknown>)[r.key] = r.value;
  }
  return out;
}

function readCache(): Row[] {
  try {
    return JSON.parse(localStorage.getItem(CACHE) ?? "[]") as Row[];
  } catch {
    return [];
  }
}

/** Public read through the Supabase REST endpoint, so visitors never download the Supabase library. */
export async function fetchRows(): Promise<Row[]> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/site_content?select=key,value`, {
    // The apikey header alone reads as the public (anon) role; it works with both the
    // newer sb_publishable_ keys and the older anon JWT keys.
    headers: { apikey: SUPABASE_ANON_KEY },
  });
  if (!res.ok) throw new Error(`Content request failed (${res.status})`);
  return (await res.json()) as Row[];
}

type Ctx = {
  content: SiteContent;
  /** Saved rows as they are in the database, keyed by content key. */
  saved: Partial<Record<ContentKey, unknown>>;
  status: "default" | "cached" | "live" | "error";
  setRow: (key: ContentKey, value: unknown) => void;
  reload: () => Promise<void>;
};

const ContentCtx = createContext<Ctx | null>(null);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [rows, setRows] = useState<Row[]>(() => (hasSupabase ? readCache() : []));
  const [status, setStatus] = useState<Ctx["status"]>(() => (hasSupabase && readCache().length ? "cached" : "default"));

  const reload = useCallback(async () => {
    if (!hasSupabase) return;
    try {
      const fresh = await fetchRows();
      setRows(fresh);
      setStatus("live");
      localStorage.setItem(CACHE, JSON.stringify(fresh));
    } catch {
      setStatus((s) => (s === "cached" ? s : "error"));
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  const setRow = useCallback((key: ContentKey, value: unknown) => {
    setRows((prev) => {
      const next = [...prev.filter((r) => r.key !== key), { key, value }];
      localStorage.setItem(CACHE, JSON.stringify(next));
      return next;
    });
  }, []);

  const content = useMemo(() => merge(rows), [rows]);
  const saved = useMemo(() => Object.fromEntries(rows.map((r) => [r.key, r.value])) as Ctx["saved"], [rows]);

  return <ContentCtx.Provider value={{ content, saved, status, setRow, reload }}>{children}</ContentCtx.Provider>;
}

export function useContentState() {
  const ctx = useContext(ContentCtx);
  if (!ctx) throw new Error("useContent must be used inside ContentProvider");
  return ctx;
}

export function useContent() {
  return useContentState().content;
}

/** Shortcut for one line of site copy. */
export function useText() {
  const { text } = useContent();
  return (key: string) => text[key] ?? "";
}
