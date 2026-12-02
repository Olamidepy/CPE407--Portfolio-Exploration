import { PageHeader } from "@/components/SectionHeading";
import { Gallery } from "@/sections/Events";

export default function GalleryPage() {
  return (
    <>
      <PageHeader eyebrow="Gallery" title="In" muted="pictures" intro="Photos from Imole De, the TETFund program in Abuja and the AI upskilling session in Lagos." />
      <section className="px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Gallery />
        </div>
      </section>
    </>
  );
}
