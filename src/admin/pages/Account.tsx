import { useState } from "react";
import { Loader2 } from "lucide-react";

import { supabase } from "../supabase";
import { displayName } from "../username";
import { Card, Label, PageTitle, btn, inputCls } from "../ui";

export default function Account({ email }: { email?: string }) {
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);

  async function change(e: React.FormEvent) {
    e.preventDefault();
    if (pw.length < 8) return setNote({ ok: false, text: "Use at least 8 characters." });
    if (pw !== pw2) return setNote({ ok: false, text: "The two passwords do not match." });
    setBusy(true);
    const { error } = (await supabase?.auth.updateUser({ password: pw })) ?? {};
    setBusy(false);
    setNote(error ? { ok: false, text: error.message } : { ok: true, text: "Password changed." });
    if (!error) {
      setPw("");
      setPw2("");
    }
  }

  return (
    <>
      <PageTitle title="Account" intro={`Signed in as ${displayName(email)}.`} />
      <Card title="Change password">
        <form onSubmit={change} className="grid max-w-md gap-4">
          <Label label="New password">
            <input className={inputCls} type="password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} />
          </Label>
          <Label label="New password again">
            <input className={inputCls} type="password" autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.target.value)} />
          </Label>
          {note && <p className={note.ok ? "text-sm text-neutral-300" : "text-sm text-red-400"}>{note.text}</p>}
          <button type="submit" className={`${btn.primary} justify-self-start`} disabled={busy}>
            {busy && <Loader2 className="size-4 animate-spin" />} Change password
          </button>
        </form>
      </Card>
      <Card title="Sign out">
        <button type="button" className={btn.ghost} onClick={() => supabase?.auth.signOut()}>
          Sign out of the admin panel
        </button>
      </Card>
    </>
  );
}
