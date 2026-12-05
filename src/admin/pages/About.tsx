import type { Education, Experience, Membership } from "@/content/types";
import { Card, LinesInput, ListEditor, PageTitle, SaveBar, type FieldDef } from "../ui";
import { useEditor } from "../useEditor";

const EDU: FieldDef[] = [
  { name: "degree", label: "Degree", wide: true },
  { name: "school", label: "Institution" },
  { name: "years", label: "Years", placeholder: "2013 to 2014" },
  { name: "note", label: "Note (optional)", placeholder: "Graduated with Distinction", wide: true },
];
const EXP: FieldDef[] = [
  { name: "role", label: "Role" },
  { name: "years", label: "Years", placeholder: "2023 to present" },
  { name: "org", label: "Organisation", wide: true },
  { name: "text", label: "Description", type: "textarea" },
];
const MEM: FieldDef[] = [
  { name: "status", label: "Status", placeholder: "Registered Member" },
  { name: "year", label: "Since (year)" },
  { name: "body", label: "Body", wide: true },
];

export default function About() {
  const ed = useEditor(["education", "experience", "memberships", "skills"]);
  const d = ed.draft;
  return (
    <>
      <PageTitle title="About and CV" intro="Education, appointments, registrations and skills on the About page. The biography paragraphs are under Page text." />
      <Card title="Education">
        <ListEditor<Education>
          items={d.education}
          onChange={(v) => ed.set("education", v)}
          fields={EDU}
          addLabel="Add qualification"
          noun="qualification"
          blank={() => ({ degree: "", school: "", years: "", note: "" })}
          summary={(e) => e.degree}
        />
      </Card>
      <Card title="Appointments">
        <ListEditor<Experience>
          items={d.experience}
          onChange={(v) => ed.set("experience", v)}
          fields={EXP}
          addAtTop
          addLabel="Add appointment"
          noun="appointment"
          blank={() => ({ role: "", org: "", years: "", text: "" })}
          summary={(e) => (e.role ? `${e.role}, ${e.years}` : "")}
        />
      </Card>
      <Card title="Professional registration" intro="The first one is shown in blue.">
        <ListEditor<Membership>
          items={d.memberships}
          onChange={(v) => ed.set("memberships", v)}
          fields={MEM}
          addLabel="Add registration"
          noun="registration"
          blank={() => ({ body: "", status: "", year: "" })}
          summary={(m) => m.body}
        />
      </Card>
      <Card title="Skills and tools" intro="One per line.">
        <LinesInput value={d.skills} onChange={(v) => ed.set("skills", v)} />
      </Card>
      <SaveBar editor={ed} />
    </>
  );
}
