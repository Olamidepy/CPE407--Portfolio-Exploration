import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { useContentState } from "@/content/store";
import type { ContentKey, SiteContent } from "@/content/types";
import { supabase } from "./supabase";

/** Shared flag so the sidebar can warn before leaving a page with unsaved changes. */
export const DirtyCtx = createContext<{ dirty: boolean; setDirty: (d: boolean) => void }>({ dirty: false, setDirty: () => {} });

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/**
 * Holds an editable copy of some content keys. Nothing reaches the live site until save().
 */
export function useEditor<K extends ContentKey>(keys: K[]) {
  const { content, setRow } = useContentState();
  const { setDirty } = useContext(DirtyCtx);
  const keyList = keys.join(",");
  const pick = useCallback(() => Object.fromEntries(keys.map((k) => [k, structuredClone(content[k])])) as Pick<SiteContent, K>, [content, keyList]);

  const [draft, setDraft] = useState(pick);
  const [touched, setTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  // Content can arrive from the database after the page opens; follow it until the first edit.
  useEffect(() => {
    if (!touched) setDraft(pick());
  }, [pick, touched]);

  const changed = useMemo(() => keys.filter((k) => !same(draft[k], content[k])), [draft, content, keyList]);
  const dirty = touched && changed.length > 0;

  useEffect(() => {
    setDirty(dirty);
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty, setDirty]);

  useEffect(() => () => setDirty(false), [setDirty]);

  function set<T extends K>(key: T, value: SiteContent[T]) {
    setTouched(true);
    setMessage(null);
    setDraft((d) => ({ ...d, [key]: value }));
  }

  /** Change a key based on its latest value; safe when several uploads finish at once. */
  function update<T extends K>(key: T, fn: (prev: SiteContent[T]) => SiteContent[T]) {
    setTouched(true);
    setMessage(null);
    setDraft((d) => ({ ...d, [key]: fn(d[key]) }));
  }

  async function save() {
    if (!supabase) return;
    setSaving(true);
    setMessage(null);
    const rows = changed.map((key) => ({ key, value: draft[key], updated_at: new Date().toISOString() }));
    const { error } = await supabase.from("site_content").upsert(rows);
    setSaving(false);
    if (error) {
      setMessage({ kind: "error", text: `Not saved: ${error.message}` });
      return;
    }
    rows.forEach((r) => setRow(r.key, r.value));
    setTouched(false);
    setMessage({ kind: "ok", text: "Saved. The live site now shows these changes." });
  }

  function discard() {
    setDraft(pick());
    setTouched(false);
    setMessage(null);
  }

  return { draft, set, update, dirty, saving, message, save, discard };
}

export type Editor<K extends ContentKey> = ReturnType<typeof useEditor<K>>;
