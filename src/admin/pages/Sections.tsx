import { useState } from "react";
import { ArrowDown, ArrowUp, Eye, EyeOff, Plus, Trash2 } from "lucide-react";

import { CustomSectionView } from "@/content/CustomSections";
import { LAYOUTS, PAGES, type CustomSection, type Layout, type PageKey, type SectionItem } from "@/content/types";
import { Card, Fields, Label, ListEditor, PageTitle, SaveBar, btn, inputCls, move, type FieldDef } from "../ui";
import { useEditor } from "../useEditor";

const ABOUT: Record<Layout, string> = {
  text: "Paragraphs of text, with an optional photo beside them.",
  cards: "A grid of cards, each with a photo, a small label, a title, text and an optional link.",
  gallery: "A grid of photos with captions that open full size.",
  timeline: "A vertical list of dated entries, like the education list on the About page.",
};

const ITEM_FIELDS: Record<Layout, FieldDef[]> = {
  text: [{ name: "image", label: "Photo", type: "image" }],
  cards: [
    { name: "title", label: "Title" },
    { name: "subtitle", label: "Small label above the title" },
    { name: "text", label: "Text", type: "textarea" },
    { name: "link", label: "Link (optional)", type: "url", wide: true },
    { name: "image", label: "Photo (optional)", type: "image" },
  ],
  gallery: [
    { name: "image", label: "Photo", type: "image" },
    { name: "title", label: "Caption", wide: true },
  ],
  timeline: [
    { name: "subtitle", label: "Date or years" },
    { name: "title", label: "Title" },
    { name: "text", label: "Text", type: "textarea" },
    { name: "link", label: "Link (optional)", type: "url", wide: true },
  ],
};

const ITEM_NOUN: Record<Layout, string> = { text: "photo", cards: "card", gallery: "photo", timeline: "entry" };

const blankItem = (): SectionItem => ({ title: "", subtitle: "", text: "", image: "", link: "" });

const HEAD: FieldDef[] = [
  { name: "eyebrow", label: "Small label", placeholder: "Teaching" },
  { name: "title", label: "Heading", placeholder: "Courses" },
  { name: "muted", label: "Heading, grey part (optional)", placeholder: "taught at FUTA" },
];

export default function Sections() {
  const ed = useEditor(["sections"]);
  const list = ed.draft.sections;
  const [open, setOpen] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [page, setPage] = useState<PageKey>("about");
  const [layout, setLayout] = useState<Layout>("cards");

  const update = (id: string, s: CustomSection) => ed.set("sections", list.map((x) => (x.id === id ? s : x)));

  function add() {
    const s: CustomSection = {
      id: Math.random().toString(36).slice(2, 10),
      page,
      layout,
      eyebrow: "",
      title: "",
      muted: "",
      body: "",
      items: layout === "text" ? [] : [blankItem()],
      hidden: false,
    };
    ed.set("sections", [...list, s]);
    setOpen(s.id);
  }

  return (
    <>
      <PageTitle title="Custom sections" intro="Add new sections to any page from four layouts. They appear at the end of the page, before the footer, in the order shown here." />

      <Card title="Add a section">
        <div className="grid gap-4 md:grid-cols-2">
          <Label label="Page">
            <select className={inputCls} value={page} onChange={(e) => setPage(e.target.value as PageKey)}>
              {Object.entries(PAGES).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </Label>
          <Label label="Layout" hint={ABOUT[layout]}>
            <select className={inputCls} value={layout} onChange={(e) => setLayout(e.target.value as Layout)}>
              {Object.entries(LAYOUTS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </Label>
        </div>
        <button type="button" className={`${btn.primary} mt-5`} onClick={add}>
          <Plus className="size-4" /> Add section
        </button>
      </Card>

      {list.length === 0 && <p className="py-4 text-sm text-neutral-500">No custom sections yet.</p>}

      {list.map((s, i) => (
        <Card
          key={s.id}
          title={s.title ? `${s.title}${s.muted ? ` ${s.muted}` : ""}` : "New section"}
          intro={`${PAGES[s.page]} page, ${LAYOUTS[s.layout].toLowerCase()}${s.hidden ? ", hidden" : ""}`}
          actions={
            <div className="flex gap-1.5">
              <button type="button" className={btn.icon} disabled={i === 0} onClick={() => ed.set("sections", move(list, i, i - 1))} aria-label="Move up">
                <ArrowUp className="size-3.5" />
              </button>
              <button type="button" className={btn.icon} disabled={i === list.length - 1} onClick={() => ed.set("sections", move(list, i, i + 1))} aria-label="Move down">
                <ArrowDown className="size-3.5" />
              </button>
              <button
                type="button"
                className={btn.icon}
                title={s.hidden ? "Show on the site" : "Hide from the site"}
                onClick={() => update(s.id, { ...s, hidden: !s.hidden })}
              >
                {s.hidden ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
              </button>
              <button
                type="button"
                className={btn.danger}
                aria-label="Delete section"
                onClick={() => window.confirm("Delete this section?") && ed.set("sections", list.filter((x) => x.id !== s.id))}
              >
                <Trash2 className="size-3.5" />
              </button>
            </div>
          }
        >
          <div className="flex flex-wrap gap-2">
            <button type="button" className={btn.ghost} onClick={() => setOpen(open === s.id ? null : s.id)}>
              {open === s.id ? "Close editor" : "Edit"}
            </button>
            <button type="button" className={btn.ghost} onClick={() => setPreview(preview === s.id ? null : s.id)}>
              {preview === s.id ? "Hide preview" : "Preview"}
            </button>
          </div>

          {open === s.id && (
            <div className="mt-6 space-y-5 border-t border-white/[0.07] pt-6">
              <div className="grid gap-4 md:grid-cols-2">
                <Label label="Page">
                  <select className={inputCls} value={s.page} onChange={(e) => update(s.id, { ...s, page: e.target.value as PageKey })}>
                    {Object.entries(PAGES).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v}
                      </option>
                    ))}
                  </select>
                </Label>
                <Label label="Layout">
                  <select className={inputCls} value={s.layout} onChange={(e) => update(s.id, { ...s, layout: e.target.value as Layout })}>
                    {Object.entries(LAYOUTS).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v}
                      </option>
                    ))}
                  </select>
                </Label>
              </div>
              <Fields fields={HEAD} value={s as unknown as Record<string, unknown>} onChange={(v) => update(s.id, v as unknown as CustomSection)} />
              <Label
                label={s.layout === "text" ? "Text" : "Introduction (optional)"}
                hint="Leave a blank line between paragraphs. Wrap words in **double stars** to show them in white."
              >
                <textarea className={`${inputCls} min-h-32 leading-relaxed`} rows={6} value={s.body} onChange={(e) => update(s.id, { ...s, body: e.target.value })} />
              </Label>
              <div>
                <p className="mb-2 text-xs font-medium text-neutral-400">{s.layout === "text" ? "Photo beside the text (optional, first one is used)" : `${LAYOUTS[s.layout]} items`}</p>
                <ListEditor<SectionItem>
                  items={s.items}
                  onChange={(items) => update(s.id, { ...s, items })}
                  fields={ITEM_FIELDS[s.layout]}
                  addLabel={`Add ${ITEM_NOUN[s.layout]}`}
                  noun={ITEM_NOUN[s.layout]}
                  blank={blankItem}
                  summary={(it) => it.title || (it.image ? `Photo ${it.image.split("/").pop()}` : "")}
                />
              </div>
            </div>
          )}

          {preview === s.id && (
            <div className="-mx-5 mt-6 overflow-hidden border-t border-white/[0.07] md:-mx-7">
              <CustomSectionView s={s} />
            </div>
          )}
        </Card>
      ))}

      <SaveBar editor={ed} />
    </>
  );
}
