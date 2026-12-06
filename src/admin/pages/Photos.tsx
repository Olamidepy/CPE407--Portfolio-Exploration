import { useState } from "react";
import { ArrowLeft, ArrowRight, Plus, Star, Trash2 } from "lucide-react";

import { DropZone, Card, ImageField, Label, LinkInput, PageTitle, SaveBar, btn, inputCls, move, thumb } from "../ui";
import { useEditor } from "../useEditor";
import type { Album } from "@/content/types";

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "album";

export default function Photos() {
  const ed = useEditor(["gallery", "albums", "heroSlides", "text"]);
  const { gallery, albums, heroSlides, text } = ed.draft;
  const [target, setTarget] = useState<string>(albums[0]?.key ?? "hero");
  const [filter, setFilter] = useState("all");
  const [newAlbum, setNewAlbum] = useState("");

  const label = (k: string) => albums.find((a) => a.key === k)?.label ?? k;

  function addUploaded(id: string) {
    if (target === "hero") ed.update("heroSlides", (prev) => [...prev, id]);
    else ed.update("gallery", (prev) => [{ id, set: target, caption: "" }, ...prev]);
  }

  function addAlbum() {
    const name = newAlbum.trim();
    if (!name) return;
    let key = slug(name);
    while (albums.some((a) => a.key === key)) key += "-2";
    ed.set("albums", [...albums, { key, label: name }]);
    setNewAlbum("");
    setTarget(key);
  }

  function removeAlbum(a: Album) {
    const n = gallery.filter((g) => g.set === a.key).length;
    if (n) return window.alert(`Move or delete the ${n} photo${n === 1 ? "" : "s"} in ${a.label} first.`);
    ed.set("albums", albums.filter((x) => x.key !== a.key));
  }

  const shown = gallery.map((g, i) => ({ g, i })).filter(({ g }) => filter === "all" || g.set === filter);

  return (
    <>
      <PageTitle title="Photos" intro="Upload photos from the computer or paste a link, write captions, sort them into albums and choose the home page slideshow. Press Save changes when you finish." />

      <Card title="Upload photos">
        <Label label="Add the photos to" className="mb-4 max-w-sm">
          <select className={inputCls} value={target} onChange={(e) => setTarget(e.target.value)}>
            {albums.map((a) => (
              <option key={a.key} value={a.key}>
                Gallery: {a.label}
              </option>
            ))}
            <option value="hero">Home page slideshow</option>
          </select>
        </Label>
        <DropZone onUploaded={(id) => addUploaded(id)} />
        <p className="mt-5 mb-2 text-xs font-medium text-neutral-400">Or add a photo by its link</p>
        <LinkInput onAdd={addUploaded} />
        <p className="mt-2 text-xs text-neutral-600">
          In Cloudinary, open a photo in the Media Library and copy its link. Cloudinary links load fastest because the site resizes them; links from other
          sites are shown as they are.
        </p>
      </Card>

      <Card title={`Gallery (${gallery.length})`} intro="The first photos appear on the home page. Use the arrows to change the order.">
        <div className="mb-5 flex flex-wrap gap-2">
          {[{ key: "all", label: "All" }, ...albums].map((a) => (
            <button
              key={a.key}
              type="button"
              onClick={() => setFilter(a.key)}
              className={filter === a.key ? "rounded-full bg-brand px-4 py-1.5 text-xs text-white" : "rounded-full border border-white/10 px-4 py-1.5 text-xs text-neutral-400 hover:text-white"}
            >
              {a.label}
            </button>
          ))}
        </div>
        {shown.length === 0 && <p className="py-6 text-sm text-neutral-500">No photos in this album yet.</p>}
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map(({ g, i }) => (
            <li key={g.id + i} className="overflow-hidden rounded-2xl border border-white/[0.08] bg-black">
              <div className="relative aspect-[4/3] bg-neutral-900">
                <img src={thumb(g.id)} alt={g.caption} loading="lazy" className="h-full w-full object-cover" />
                {heroSlides.includes(g.id) && (
                  <span className="absolute top-2 left-2 rounded-full bg-brand px-2.5 py-1 text-[10px] text-white">In slideshow</span>
                )}
              </div>
              <div className="space-y-2.5 p-3">
                <input
                  className={inputCls}
                  value={g.caption}
                  placeholder="Caption"
                  onChange={(e) => ed.set("gallery", gallery.map((x, n) => (n === i ? { ...x, caption: e.target.value } : x)))}
                />
                <select className={inputCls} value={g.set} onChange={(e) => ed.set("gallery", gallery.map((x, n) => (n === i ? { ...x, set: e.target.value } : x)))}>
                  {albums.map((a) => (
                    <option key={a.key} value={a.key}>
                      {a.label}
                    </option>
                  ))}
                  {!albums.some((a) => a.key === g.set) && <option value={g.set}>{label(g.set)}</option>}
                </select>
                <div className="flex items-center gap-1.5">
                  <button type="button" className={btn.icon} disabled={i === 0} onClick={() => ed.set("gallery", move(gallery, i, i - 1))} aria-label="Move earlier">
                    <ArrowLeft className="size-3.5" />
                  </button>
                  <button type="button" className={btn.icon} disabled={i === gallery.length - 1} onClick={() => ed.set("gallery", move(gallery, i, i + 1))} aria-label="Move later">
                    <ArrowRight className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    className={btn.icon}
                    title={heroSlides.includes(g.id) ? "Remove from the slideshow" : "Add to the home page slideshow"}
                    onClick={() => ed.set("heroSlides", heroSlides.includes(g.id) ? heroSlides.filter((h) => h !== g.id) : [...heroSlides, g.id])}
                  >
                    <Star className={heroSlides.includes(g.id) ? "size-3.5 fill-brand text-brand" : "size-3.5"} />
                  </button>
                  <span className="flex-1" />
                  <button
                    type="button"
                    className={btn.danger}
                    aria-label="Delete photo"
                    onClick={() => window.confirm("Remove this photo from the gallery?") && ed.set("gallery", gallery.filter((_, n) => n !== i))}
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <Card title={`Home page slideshow (${heroSlides.length})`} intro="Full-screen photos behind the name on the home page, shown in this order for four seconds each. Wide, landscape photos work best.">
        {heroSlides.length === 0 && <p className="py-4 text-sm text-neutral-500">No slides. The hero shows a plain black background.</p>}
        <ol className="grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {heroSlides.map((id, i) => (
            <li key={id + i} className="overflow-hidden rounded-2xl border border-white/[0.08] bg-black">
              <img src={thumb(id, "c_fill,g_auto,w_400,h_225")} alt="" className="aspect-video w-full object-cover" />
              <div className="flex items-center gap-1.5 p-2">
                <span className="w-6 text-center text-xs text-neutral-500">{i + 1}</span>
                <button type="button" className={btn.icon} disabled={i === 0} onClick={() => ed.set("heroSlides", move(heroSlides, i, i - 1))} aria-label="Move earlier">
                  <ArrowLeft className="size-3.5" />
                </button>
                <button type="button" className={btn.icon} disabled={i === heroSlides.length - 1} onClick={() => ed.set("heroSlides", move(heroSlides, i, i + 1))} aria-label="Move later">
                  <ArrowRight className="size-3.5" />
                </button>
                <span className="flex-1" />
                <button type="button" className={btn.danger} onClick={() => ed.set("heroSlides", heroSlides.filter((_, n) => n !== i))} aria-label="Remove slide">
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-neutral-500">To add a slide, upload with "Home page slideshow" chosen above, or press the star on a gallery photo.</p>
      </Card>

      <Card title="Albums" intro="Albums become the filter buttons on the Gallery page. An album only shows on the site once it has photos.">
        <ul className="space-y-2">
          {albums.map((a, i) => (
            <li key={a.key} className="flex items-center gap-2">
              <input className={inputCls} value={a.label} onChange={(e) => ed.set("albums", albums.map((x, n) => (n === i ? { ...x, label: e.target.value } : x)))} />
              <span className="w-16 shrink-0 text-right text-xs text-neutral-500">{gallery.filter((g) => g.set === a.key).length} photos</span>
              <button type="button" className={btn.danger} onClick={() => removeAlbum(a)} aria-label={`Delete album ${a.label}`}>
                <Trash2 className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex gap-2">
          <input className={inputCls} value={newAlbum} placeholder="New album name" onChange={(e) => setNewAlbum(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addAlbum()} />
          <button type="button" className={btn.ghost} onClick={addAlbum}>
            <Plus className="size-4" /> Add
          </button>
        </div>
      </Card>

      <Card title="Portrait" intro="The photo on the About page and beside the home page introduction.">
        <ImageField value={text.portrait} onChange={(v) => ed.set("text", { ...text, portrait: v })} />
      </Card>

      <SaveBar editor={ed} />
    </>
  );
}
