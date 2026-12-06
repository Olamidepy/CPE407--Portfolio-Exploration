import { PageHeader } from "@/components/SectionHeading";
import { ResearchRows } from "@/sections/Research";
import { useText } from "@/content/store";

export default function ResearchPage() {
  const t = useText();
  return (
    <>
      <PageHeader
        eyebrow="Research"
        title={t("research.title")}
        muted={t("research.muted")}
        intro={t("research.intro")}
      />
      <section className="px-4 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <ResearchRows />
        </div>
      </section>
    </>
  );
}
