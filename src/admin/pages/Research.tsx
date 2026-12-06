import { AREAS } from "@/data/site";
import type { ResearchItem } from "@/content/types";
import { Card, ListEditor, PageTitle, SaveBar, type FieldDef } from "../ui";
import { useEditor } from "../useEditor";

const FIELDS: FieldDef[] = [
  { name: "key", label: "Area (links the papers)", type: "select", options: AREAS },
  { name: "title", label: "Title" },
  { name: "short", label: "Short line", wide: true },
  { name: "text", label: "Description", type: "textarea" },
  { name: "tags", label: "Topics, one per line", type: "lines" },
];

export default function Research() {
  const ed = useEditor(["research"]);
  return (
    <>
      <PageTitle title="Research areas" intro="Each area lists the publications tagged with it. The order here is the order on the site." />
      <Card>
        <ListEditor<ResearchItem>
          items={ed.draft.research}
          onChange={(v) => ed.set("research", v)}
          fields={FIELDS}
          addLabel="Add area"
          noun="research area"
          blank={() => ({ key: "ai", title: "", short: "", text: "", tags: [] })}
          summary={(r) => r.title}
        />
      </Card>
      <SaveBar editor={ed} />
    </>
  );
}
