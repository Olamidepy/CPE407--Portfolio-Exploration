import { PageHeader } from "@/components/SectionHeading";
import { ResearchRows } from "@/sections/Research";

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Research"
        muted="areas"
        intro="Work across communication engineering, embedded systems and applied machine learning, usually aimed at problems that matter locally: health, farming, energy and small business."
      />
      <section className="px-4 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <ResearchRows />
        </div>
      </section>
    </>
  );
}
