import type { EventItem } from "@/content/types";
import { Card, ListEditor, PageTitle, SaveBar, type FieldDef } from "../ui";
import { useEditor } from "../useEditor";

const FIELDS: FieldDef[] = [
  { name: "title", label: "Title", wide: true },
  { name: "kind", label: "Type and year", placeholder: "Workshop, 2026" },
  { name: "place", label: "Place", placeholder: "Akure, Nigeria" },
  { name: "partners", label: "Partners or organisers", wide: true },
  { name: "text", label: "Description", type: "textarea" },
  { name: "image", label: "Photo", type: "image" },
];

export default function Events() {
  const ed = useEditor(["events"]);
  return (
    <>
      <PageTitle
        title="Events"
        intro="Training, programs and exhibitions. The first event is the one featured beside the video on the home and Events pages; its heading is set under Page text."
      />
      <Card>
        <ListEditor<EventItem>
          items={ed.draft.events}
          onChange={(v) => ed.set("events", v)}
          fields={FIELDS}
          addLabel="Add event"
          noun="event"
          blank={() => ({ title: "", kind: "", place: "", partners: "", text: "", image: "" })}
          summary={(e) => e.title}
        />
      </Card>
      <SaveBar editor={ed} />
    </>
  );
}
