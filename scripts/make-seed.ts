/**
 * Writes supabase/seed.sql from the content built into the site.
 * Run with: npx tsx scripts/make-seed.ts
 */
import { writeFileSync } from "node:fs";

import { DEFAULTS } from "../src/content/defaults";

const q = (s: string) => `'${s.replace(/'/g, "''")}'`;
const rows = Object.entries(DEFAULTS)
  .map(([key, value]) => `  (${q(key)}, ${q(JSON.stringify(value))}::jsonb)`)
  .join(",\n");

writeFileSync(
  "supabase/seed.sql",
  `-- Optional: stores the current site content in the database.
-- Run after schema.sql. Rows that already exist are left as they are,
-- so this never overwrites edits made in the admin panel.
-- The admin Overview page has a button that does the same thing.

insert into public.site_content (key, value) values
${rows}
on conflict (key) do nothing;
`
);
console.log("Wrote supabase/seed.sql");
