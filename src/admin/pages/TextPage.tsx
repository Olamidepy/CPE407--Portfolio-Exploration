import { TEXT_FIELDS } from "@/content/text";
import { PAGES } from "@/content/types";
import { Card, Label, PageTitle, SaveBar, TextArea, inputCls } from "../ui";
import { useEditor } from "../useEditor";

const GROUPS: [string, string][] = [["site", "Whole site"], ...Object.entries(PAGES)];

export default function TextPage() {
  const ed = useEditor(["text"]);
  const text = ed.draft.text;
  const set = (k: string, v: string) => ed.set("text", { ...text, [k]: v });

  return (
    <>
      <PageTitle
        title="Page text"
        intro={
          <>
            Headings, introductions and paragraphs on each page. Headings have two parts: the white words and the grey words after them. Inside a paragraph,
            wrap words in **double stars** to show them in white.
          </>
        }
      />
      {GROUPS.map(([page, name]) => {
        const fields = TEXT_FIELDS.filter((f) => f.page === page && !f.image);
        if (!fields.length) return null;
        return (
          <Card key={page} title={name}>
            <div className="grid gap-4 md:grid-cols-2">
              {fields.map((f) => (
                <Label key={f.key} label={f.label} className={f.long ? "md:col-span-2" : undefined}>
                  {f.long ? (
                    <TextArea value={text[f.key] ?? ""} onChange={(e) => set(f.key, e.target.value)} />
                  ) : (
                    <input className={inputCls} value={text[f.key] ?? ""} onChange={(e) => set(f.key, e.target.value)} />
                  )}
                </Label>
              ))}
            </div>
          </Card>
        );
      })}
      <SaveBar editor={ed} />
    </>
  );
}
