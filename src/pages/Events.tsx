import { PageHeader, SectionHeading } from "@/components/SectionHeading";
import { EventCards, LagosFeature } from "@/sections/Events";

export default function EventsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Talks and events"
        title="Training, programs"
        muted="and exhibitions"
        intro="Programs and events where the work has been taught, built or shown."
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
