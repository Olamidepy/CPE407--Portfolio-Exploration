import { PageHeader } from "@/components/SectionHeading";
import { Gallery } from "@/sections/Events";
import { useText } from "@/content/store";

export default function GalleryPage() {
  const t = useText();
  return (
    <>
      <PageHeader eyebrow="Gallery" title={t("gallery.title")} muted={t("gallery.muted")} intro={t("gallery.intro")} />
      <section className="px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Gallery />
        </div>
      </section>
    </>
  );
}
