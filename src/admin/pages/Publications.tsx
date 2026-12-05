import { AREAS } from "@/data/site";
import type { Publication } from "@/content/types";
import { Card, ListEditor, PageTitle, SaveBar, type FieldDef } from "../ui";
import { useEditor } from "../useEditor";

const FIELDS: FieldDef[] = [
  { name: "title", label: "Title", wide: true },
  { name: "authors", label: "Authors", placeholder: "O. C. Adesoba, A. N. Other", wide: true },
  { name: "venue", label: "Journal, volume and pages", placeholder: "Journal of Edge Computing, 5(2), 290 to 305", wide: true },
  { name: "year", label: "Year", type: "number" },
  { name: "area", label: "Research area", type: "select", options: AREAS },
  { name: "url", label: "Link to the paper", type: "url", placeholder: "https://doi.org/..." },
  { name: "doi", label: "DOI (optional)", placeholder: "10.1234/abcd" },
];

export default function Publications() {
  const ed = useEditor(["publications", "metrics"]);
  const list = ed.draft.publications;
  return (
    <>
      <PageTitle title="Publications" intro="The site lists papers newest first and groups them by research area. Click a paper to edit it." />
      <Card title={`Papers (${list.length})`}>
        <ListEditor<Publication>
          items={list}
          onChange={(v) => ed.set("publications", v)}
          fields={FIELDS}
          addAtTop
          addLabel="Add publication"
          noun="publication"
          blank={() => ({ year: new Date().getFullYear(), title: "", authors: "O. C. Adesoba", venue: "", url: "", doi: "", area: "ai" })}
          summary={(p) => (p.title ? `${p.year}  ${p.title}` : "")}
        />
        {ed.draft.metrics.publications !== list.length && (
          <p className="mt-4 text-xs text-neutral-500">
            The publication count shown on the site is {ed.draft.metrics.publications}.{" "}
            <button type="button" className="text-brand hover:underline" onClick={() => ed.set("metrics", { ...ed.draft.metrics, publications: list.length })}>
              Set it to {list.length}
            </button>
          </p>
        )}
      </Card>
      <SaveBar editor={ed} />
    </>
  );
}
