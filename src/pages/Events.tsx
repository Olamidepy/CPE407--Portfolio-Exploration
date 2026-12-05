import { PageHeader, SectionHeading } from "@/components/SectionHeading";
import { EventCards, LagosFeature } from "@/sections/Events";
import { useText } from "@/content/store";

export default function EventsPage() {
  const t = useText();
  return (
    <>
      <PageHeader
        eyebrow="Talks and events"
        title={t("events.title")}
        muted={t("events.muted")}
        intro={t("events.intro")}
      />
      <section className="px-4 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <LagosFeature />
        </div>
      </section>
      <section className="border-t border-white/[0.06] px-4 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="All events" title="Programs" muted="and exhibitions" />
          <EventCards />
        </div>
      </section>
    </>
  );
}
