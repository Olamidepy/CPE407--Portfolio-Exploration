import { useId, useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, ImagePlus, Loader2, Plus, Trash2, Upload, X } from "lucide-react";

import { cld, fromLink } from "@/lib/cloudinary";
import { cn } from "@/lib/utils";
import { MAX_INPUT_MB, canUpload, uploadImage } from "./upload";

export const inputCls =
  "w-full rounded-xl border border-white/10 bg-neutral-950 px-3.5 py-2.5 text-sm text-neutral-100 placeholder:text-neutral-600 outline-none transition-colors focus:border-brand";

export const btn = {
  primary: "inline-flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand/90 disabled:opacity-50",
  ghost: "inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-neutral-200 transition-colors hover:border-white/40 disabled:opacity-40",
  icon: "grid size-8 shrink-0 place-items-center rounded-full border border-white/10 text-neutral-400 transition-colors hover:border-white/40 hover:text-white disabled:opacity-30 disabled:hover:border-white/10",
  danger: "grid size-8 shrink-0 place-items-center rounded-full border border-white/10 text-neutral-400 transition-colors hover:border-red-500 hover:text-red-400",
};

/** Thumbnail for a Cloudinary ID or a pasted URL. */
export const thumb = (id: string, t = "c_fill,g_auto,w_320,h_240") => (/^https?:\/\//.test(id) ? id : cld(id, t));

export function PageTitle({ title, intro }: { title: string; intro?: ReactNode }) {
  return (
    <header className="mb-8">
      <h1 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">{title}</h1>
      {intro && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-400">{intro}</p>}
    </header>
  );
}

export function Card({ title, intro, children, actions }: { title?: string; intro?: ReactNode; children: ReactNode; actions?: ReactNode }) {
  return (
    <section className="mb-6 rounded-3xl border border-white/[0.08] bg-neutral-950/60 p-5 md:p-7">
      {(title || actions) && (
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            {title && <h2 className="text-lg font-medium text-white">{title}</h2>}
            {intro && <p className="mt-1 max-w-2xl text-sm text-neutral-500">{intro}</p>}
          </div>
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}

export function Label({ label, hint, children, className }: { label: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-xs font-medium text-neutral-400">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-neutral-600">{hint}</span>}
    </label>
  );
}

export function TextArea(props: React.ComponentProps<"textarea">) {
  return <textarea rows={4} {...props} className={cn(inputCls, "min-h-24 resize-y leading-relaxed", props.className)} />;
}

/** One entry per line; stored as a list. */
export function LinesInput({ value, onChange, placeholder }: { value: string[]; onChange: (v: string[]) => void; placeholder?: string }) {
  const [raw, setRaw] = useState(value.join("\n"));
  const norm = (t: string) => t.split("\n").map((x) => x.trim()).filter(Boolean);
  // Follow changes made outside this box, such as Discard.
  if (norm(raw).join("\n") !== value.join("\n")) setRaw(value.join("\n"));
  return (
    <TextArea
      value={raw}
      placeholder={placeholder}
      rows={Math.max(4, value.length + 1)}
      onChange={(e) => {
        setRaw(e.target.value);
        onChange(norm(e.target.value));
      }}
    />
  );
}

/** Drop zone that uploads to Cloudinary. Calls onUploaded once per finished file. */
export function DropZone({
  onUploaded,
  multiple = true,
  compact,
  label = "Drag photos here, or click to choose",
}: {
  onUploaded: (id: string, file: File) => void;
  multiple?: boolean;
  compact?: boolean;
  label?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const [jobs, setJobs] = useState<{ name: string; p: number; error?: string }[]>([]);
  const id = useId();

  async function handle(files: FileList | null) {
    if (!files?.length) return;
    const list = Array.from(files).slice(0, multiple ? 30 : 1);
    setJobs(list.map((f) => ({ name: f.name, p: 0 })));
    await Promise.all(
      list.map(async (f, i) => {
        try {
          const cid = await uploadImage(f, (p) => setJobs((j) => j.map((x, n) => (n === i ? { ...x, p } : x))));
          onUploaded(cid, f);
          setJobs((j) => j.map((x, n) => (n === i ? { ...x, p: 1 } : x)));
        } catch (e) {
          setJobs((j) => j.map((x, n) => (n === i ? { ...x, error: (e as Error).message } : x)));
        }
      })
    );
    setJobs((j) => j.filter((x) => x.error));
  }

  if (!canUpload)
    return (
      <p className="rounded-2xl border border-dashed border-white/15 p-4 text-sm text-neutral-500">
        Uploading from the computer switches on once the Cloudinary upload preset is added to the site settings. Pasting a link works now.
      </p>
    );

  return (
    <div>
      <button
        type="button"
        aria-describedby={id}
        onClick={() => input.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          void handle(e.dataTransfer.files);
        }}
        className={cn(
          "flex w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed text-sm transition-colors",
          compact ? "px-4 py-5" : "px-6 py-12",
          over ? "border-brand bg-brand/10 text-white" : "border-white/15 text-neutral-400 hover:border-white/40 hover:text-neutral-200"
        )}
      >
        <Upload className="size-5" />
        <span id={id}>{label}</span>
        {!compact && <span className="text-xs text-neutral-600">JPG, PNG, WebP or HEIC, up to {MAX_INPUT_MB} MB each. Large photos are shrunk before upload.</span>}
      </button>
      <input ref={input} type="file" accept="image/*,.heic,.heif" multiple={multiple} hidden onChange={(e) => void handle(e.target.files).then(() => (e.target.value = ""))} />
      {jobs.length > 0 && (
        <ul className="mt-3 space-y-2 text-xs">
          {jobs.map((j, i) => (
            <li key={i} className="flex items-center gap-3">
              <span className="w-40 truncate text-neutral-400">{j.name}</span>
              {j.error ? (
                <span className="text-red-400">{j.error}</span>
              ) : (
                <span className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                  <span className="block h-full bg-brand transition-[width]" style={{ width: `${Math.round(j.p * 100)}%` }} />
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Box for adding a photo by its link: a Cloudinary link or any direct image address. */
export function LinkInput({ onAdd, label = "Add" }: { onAdd: (id: string) => void; label?: string }) {
  const [v, setV] = useState("");
  const [err, setErr] = useState("");
  const add = () => {
    const url = v.trim();
    if (!url) return;
    if (!/^https?:\/\/\S+$/i.test(url)) return setErr("Paste a full link that starts with https://");
    onAdd(fromLink(url));
    setV("");
    setErr("");
  };
  return (
    <div>
      <div className="flex gap-2">
        <input
          className={inputCls}
          value={v}
          placeholder="https://res.cloudinary.com/..."
          onChange={(e) => setV(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), add())}
        />
        <button type="button" className={btn.ghost} onClick={add}>
          {label}
        </button>
      </div>
      {err && <p className="mt-1 text-xs text-red-400">{err}</p>}
    </div>
  );
}

/** A single image: preview, replace by upload, or paste a link. */
export function ImageField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl border border-white/10 bg-neutral-900 sm:w-40">
        {value ? (
          <>
            <img src={thumb(value)} alt="" className="h-full w-full object-cover" />
            <button type="button" onClick={() => onChange("")} className="absolute top-1.5 right-1.5 grid size-6 place-items-center rounded-full bg-black/70 text-white" aria-label="Remove photo">
              <X className="size-3.5" />
            </button>
          </>
        ) : (
          <span className="grid h-full place-items-center text-neutral-600">
            <ImagePlus className="size-5" />
          </span>
        )}
      </div>
      <div className="flex-1 space-y-2">
        <DropZone compact multiple={false} onUploaded={(id) => onChange(id)} label={value ? "Replace from computer" : "Upload from computer"} />
        <LinkInput onAdd={onChange} label={value ? "Replace" : "Use link"} />
      </div>
    </div>
  );
}

export type FieldDef = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "number" | "select" | "image" | "lines" | "url";
  options?: Record<string, string>;
  placeholder?: string;
  hint?: string;
  wide?: boolean;
};

type Obj = Record<string, unknown>;

export function FieldInput({ f, value, onChange }: { f: FieldDef; value: unknown; onChange: (v: unknown) => void }) {
  switch (f.type) {
    case "textarea":
      return <TextArea value={(value as string) ?? ""} placeholder={f.placeholder} onChange={(e) => onChange(e.target.value)} />;
    case "number":
      return <input type="number" className={inputCls} value={(value as number) ?? 0} onChange={(e) => onChange(Number(e.target.value))} />;
    case "select":
      return (
        <select className={inputCls} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)}>
          {Object.entries(f.options ?? {}).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
      );
    case "image":
      return <ImageField value={(value as string) ?? ""} onChange={onChange} />;
    case "lines":
      return <LinesInput value={(value as string[]) ?? []} onChange={onChange} placeholder={f.placeholder} />;
    default:
      return (
        <input
          type={f.type === "url" ? "url" : "text"}
          className={inputCls}
          value={(value as string) ?? ""}
          placeholder={f.placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      );
  }
}

export function Fields<T extends Obj>({ fields, value, onChange }: { fields: FieldDef[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {fields.map((f) => (
        <Label key={f.name} label={f.label} hint={f.hint} className={f.wide || f.type === "textarea" || f.type === "image" || f.type === "lines" ? "md:col-span-2" : undefined}>
          <FieldInput f={f} value={value[f.name]} onChange={(v) => onChange({ ...value, [f.name]: v })} />
        </Label>
      ))}
    </div>
  );
}

export function move<T>(list: T[], from: number, to: number) {
  if (to < 0 || to >= list.length) return list;
  const next = [...list];
  const [it] = next.splice(from, 1);
  next.splice(to, 0, it);
  return next;
}

/** Editable list of records: add, edit, reorder and delete. */
export function ListEditor<T extends Obj>({
  items,
  onChange,
  fields,
  blank,
  summary,
  addLabel = "Add",
  addAtTop,
  noun = "item",
}: {
  items: T[];
  onChange: (v: T[]) => void;
  fields: FieldDef[];
  blank: () => T;
  summary: (it: T) => string;
  addLabel?: string;
  addAtTop?: boolean;
  noun?: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const add = () => {
    const next = addAtTop ? [blank(), ...items] : [...items, blank()];
    onChange(next);
    setOpen(addAtTop ? 0 : next.length - 1);
  };
  return (
    <div>
      <div className="mb-4 flex justify-end">
        <button type="button" className={btn.ghost} onClick={add}>
          <Plus className="size-4" /> {addLabel}
        </button>
      </div>
      {items.length === 0 && <p className="py-6 text-sm text-neutral-500">Nothing here yet.</p>}
      <ol className="space-y-2">
        {items.map((it, i) => (
          <li key={i} className="rounded-2xl border border-white/[0.08] bg-black">
            <div className="flex items-center gap-2 p-2 pl-4">
              <button type="button" onClick={() => setOpen(open === i ? null : i)} className="min-w-0 flex-1 py-1.5 text-left">
                <span className="block truncate text-sm text-neutral-100">{summary(it) || `New ${noun}`}</span>
              </button>
              <button type="button" className={btn.icon} disabled={i === 0} onClick={() => (onChange(move(items, i, i - 1)), setOpen(null))} aria-label="Move up">
                <ArrowUp className="size-3.5" />
              </button>
              <button type="button" className={btn.icon} disabled={i === items.length - 1} onClick={() => (onChange(move(items, i, i + 1)), setOpen(null))} aria-label="Move down">
                <ArrowDown className="size-3.5" />
              </button>
              <button
                type="button"
                className={btn.danger}
                onClick={() => {
                  if (window.confirm(`Delete this ${noun}? It leaves the site when you save.`)) {
                    onChange(items.filter((_, n) => n !== i));
                    setOpen(null);
                  }
                }}
                aria-label={`Delete ${noun}`}
              >
                <Trash2 className="size-3.5" />
              </button>
            </div>
            {open === i && (
              <div className="border-t border-white/[0.08] p-4 md:p-5">
                <Fields fields={fields} value={it} onChange={(v) => onChange(items.map((x, n) => (n === i ? v : x)))} />
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Sticky bar with Save and Discard, shown while there are unsaved changes or a message. */
export function SaveBar({ editor }: { editor: { dirty: boolean; saving: boolean; message: { kind: "ok" | "error"; text: string } | null; save: () => void; discard: () => void } }) {
  if (!editor.dirty && !editor.message) return null;
  return (
    <div className="sticky bottom-4 z-20 mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-neutral-900/95 px-5 py-3 shadow-2xl backdrop-blur">
      <p className={cn("text-sm", editor.message?.kind === "error" ? "text-red-400" : editor.dirty ? "text-neutral-300" : "text-neutral-400")}>
        {editor.message && !editor.dirty ? editor.message.text : editor.message?.kind === "error" ? editor.message.text : "You have unsaved changes."}
      </p>
      {editor.dirty && (
        <div className="flex gap-2">
          <button type="button" className={btn.ghost} onClick={editor.discard} disabled={editor.saving}>
            Discard
          </button>
          <button type="button" className={btn.primary} onClick={editor.save} disabled={editor.saving}>
            {editor.saving && <Loader2 className="size-4 animate-spin" />} Save changes
          </button>
        </div>
      )}
    </div>
  );
}
