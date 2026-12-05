import type { Metrics, Profile } from "@/content/types";
import { Card, Fields, ListEditor, PageTitle, SaveBar, type FieldDef } from "../ui";
import { useEditor } from "../useEditor";

const ICONS = { researchgate: "ResearchGate", scholar: "Google Scholar", linkedin: "LinkedIn", futa: "FUTA", instagram: "Instagram", facebook: "Facebook" };

const PROFILE: FieldDef[] = [
  { name: "name", label: "Name", placeholder: "LinkedIn" },
  { name: "icon", label: "Icon", type: "select", options: ICONS },
  { name: "handle", label: "Handle shown beside it" },
  { name: "url", label: "Link", type: "url" },
];
const METRIC: FieldDef[] = [
  { name: "publications", label: "Publications", type: "number" },
  { name: "citations", label: "Citations", type: "number" },
  { name: "hIndex", label: "h-index", type: "number" },
  { name: "i10", label: "i10-index", type: "number" },
  { name: "asOf", label: "Read on", placeholder: "December 2026" },
];

export default function Links() {
  const ed = useEditor(["profiles", "metrics"]);
  return (
    <>
      <PageTitle title="Profiles and metrics" />
      <Card title="Scholarly metrics" intro="Copy these from Google Scholar from time to time.">
        <Fields<Metrics & Record<string, unknown>> fields={METRIC} value={ed.draft.metrics as Metrics & Record<string, unknown>} onChange={(v) => ed.set("metrics", v)} />
      </Card>
      <Card title="Profiles" intro="Shown on the Contact page and in the footer.">
        <ListEditor<Profile>
          items={ed.draft.profiles}
          onChange={(v) => ed.set("profiles", v)}
          fields={PROFILE}
          addLabel="Add profile"
          noun="profile"
          blank={() => ({ name: "", handle: "", url: "", icon: "linkedin" })}
          summary={(p) => p.name}
        />
      </Card>
      <SaveBar editor={ed} />
    </>
  );
}
