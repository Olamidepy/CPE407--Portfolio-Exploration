import type { Fact, Step } from "@/content/types";
import { Card, ListEditor, PageTitle, SaveBar, type FieldDef } from "../ui";
import { useEditor } from "../useEditor";

const FACT: FieldDef[] = [
  { name: "k", label: "Label", placeholder: "Granted" },
  { name: "v", label: "Value", placeholder: "27 May 2025" },
];
const STEP: FieldDef[] = [
  { name: "when", label: "Date" },
  { name: "title", label: "Title" },
  { name: "text", label: "Description", type: "textarea" },
];

export default function Innovation() {
  const ed = useEditor(["innovationFacts", "innovationSteps"]);
  return (
    <>
      <PageTitle title="Innovation" intro="The Imole De patent details and timeline. The name and description are under Page text." />
      <Card title="Patent details">
        <ListEditor<Fact>
          items={ed.draft.innovationFacts}
          onChange={(v) => ed.set("innovationFacts", v)}
          fields={FACT}
          addLabel="Add detail"
          noun="detail"
          blank={() => ({ k: "", v: "" })}
          summary={(f) => (f.k ? `${f.k}: ${f.v}` : "")}
        />
      </Card>
      <Card title="Timeline">
        <ListEditor<Step>
          items={ed.draft.innovationSteps}
          onChange={(v) => ed.set("innovationSteps", v)}
          fields={STEP}
          addLabel="Add step"
          noun="step"
          blank={() => ({ when: "", title: "", text: "" })}
          summary={(s) => (s.title ? `${s.when}  ${s.title}` : "")}
        />
      </Card>
      <SaveBar editor={ed} />
    </>
  );
}
