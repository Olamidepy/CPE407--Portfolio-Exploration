import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Loader2 } from "lucide-react";

import { useContentState } from "@/content/store";
import { DEFAULTS } from "@/content/defaults";
import type { ContentKey } from "@/content/types";
import { supabase } from "../supabase";
import { canUpload } from "../upload";
import { Card, PageTitle, btn } from "../ui";

const TASKS = [
  { to: "photos", title: "Add or remove photos", text: "Upload to the gallery or the home page slideshow, write captions and choose albums." },
  { to: "publications", title: "Add a publication", text: "New papers appear on the Publications page and under their research area." },
  { to: "events", title: "Add an event", text: "Training, talks and exhibitions, each with a photo." },
  { to: "text", title: "Edit page text", text: "Headings, introductions and the biography." },
  { to: "sections", title: "Add a new section", text: "Text, cards, a photo gallery or a timeline, on any page." },
];

export default function Overview() {
  const { content, saved, status, reload } = useContentState();
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const missing = (Object.keys(DEFAULTS) as ContentKey[]).filter((k) => !(k in saved));

  async function seed() {
    if (!supabase) return;
    setBusy(true);
    const rows = missing.map((key) => ({ key, value: content[key] }));
    const { error } = await supabase.from("site_content").upsert(rows);
    setBusy(false);
    setNote(error ? `Could not copy: ${error.message}` : "The current site content is now stored in the database.");
    if (!error) await reload();
  }

  return (
    <>
      <PageTitle title="Overview" intro="Changes you save here go live on the site straight away. Visitors may need to refresh the page to see them." />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Publications", value: content.publications.length },
          { label: "Gallery photos", value: content.gallery.length },
          { label: "Events", value: content.events.length },
        ].map((s) => (
          <div key={s.label} className="rounded-3xl border border-white/[0.08] bg-neutral-950/60 p-6">
            <p className="text-3xl font-semibold text-white">{s.value}</p>
            <p className="mt-1 text-sm text-neutral-500">{s.label}</p>
          </div>
        ))}
      </div>

      <Card title="Common tasks">
        <ul className="divide-y divide-white/[0.07]">
          {TASKS.map((t) => (
            <li key={t.to}>
              <Link to={`/admin/${t.to}`} className="group flex items-center gap-4 py-4">
                <span className="flex-1">
                  <span className="block text-sm text-white">{t.title}</span>
                  <span className="mt-0.5 block text-sm text-neutral-500">{t.text}</span>
                </span>
                <ArrowRight className="size-4 text-neutral-600 transition-colors group-hover:text-brand" />
              </Link>
            </li>
          ))}
        </ul>
      </Card>

      <Card title="Status">
        <dl className="grid gap-3 text-sm sm:grid-cols-[180px_1fr]">
          <dt className="text-neutral-500">Database</dt>
          <dd className="text-neutral-200">{status === "live" ? "Connected" : status === "error" ? "Could not reach the database" : "Connecting"}</dd>
          <dt className="text-neutral-500">Photo uploads</dt>
          <dd className="text-neutral-200">{canUpload ? "Ready" : "Not set up (Cloudinary upload preset missing)"}</dd>
          <dt className="text-neutral-500">Stored content</dt>
          <dd className="text-neutral-200">
            {missing.length === 0 ? "Everything is stored in the database." : `${missing.length} of ${Object.keys(DEFAULTS).length} parts still use the built-in content.`}
          </dd>
        </dl>
        {missing.length > 0 && (
          <div className="mt-5 border-t border-white/[0.07] pt-5">
            <p className="max-w-2xl text-sm text-neutral-500">
              Parts that have never been saved show the content built into the site. Copying them into the database is optional, and changes nothing that
              visitors see.
            </p>
            <button type="button" className={`${btn.ghost} mt-4`} onClick={seed} disabled={busy}>
              {busy && <Loader2 className="size-4 animate-spin" />} Copy current content into the database
            </button>
          </div>
        )}
        {note && <p className="mt-3 text-sm text-neutral-400">{note}</p>}
      </Card>
    </>
  );
}
