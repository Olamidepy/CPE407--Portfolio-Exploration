import type { Stat } from "@/content/types";
import { Card, LinesInput, ListEditor, PageTitle, SaveBar, type FieldDef } from "../ui";
import { useEditor } from "../useEditor";

const STAT: FieldDef[] = [
  { name: "value", label: "Number", placeholder: "12" },
  { name: "label", label: "Label", placeholder: "Publications" },
];

export default function Hero() {
  const ed = useEditor(["heroRoles", "heroStats", "partners"]);
  const d = ed.draft;
  return (
    <>
      <PageTitle title="Home page hero" intro="The name, small label and pill text are under Page text. The slideshow photos are under Photos." />
      <Card title="Typed roles" intro="The lines that type out under the name, one per line.">
        <LinesInput value={d.heroRoles} onChange={(v) => ed.set("heroRoles", v)} />
      </Card>
      <Card title="Numbers" intro="Shown at the bottom of the hero. Three fit best.">
        <ListEditor<Stat>
          items={d.heroStats}
          onChange={(v) => ed.set("heroStats", v)}
          fields={STAT}
          addLabel="Add number"
          noun="number"
          blank={() => ({ value: "", label: "" })}
          summary={(s) => (s.label ? `${s.value}  ${s.label}` : "")}
        />
      </Card>
      <Card title="Partners strip" intro="Names that scroll under the hero, one per line.">
        <LinesInput value={d.partners} onChange={(v) => ed.set("partners", v)} />
      </Card>
      <SaveBar editor={ed} />
    </>
  );
}
