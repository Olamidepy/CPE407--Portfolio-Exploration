/**
 * Admins sign in with a username. Supabase Auth needs an email, so each username maps to
 * the email of its Supabase user. A full email address typed in the box is used as it is.
 */
const USERS: Record<string, string> = {
  adesoba: "ocadesoba@gmail.com",
  olamide: "inertia.stdio@gmail.com",
};

export const toLoginEmail = (name: string) => {
  const n = name.trim().toLowerCase();
  return USERS[n] ?? n;
};

/** Shows the username for a known account, and the email otherwise. */
export const displayName = (email?: string) => {
  if (!email) return "";
  const hit = Object.entries(USERS).find(([, e]) => e === email.toLowerCase());
  return hit ? hit[0].charAt(0).toUpperCase() + hit[0].slice(1) : email;
};
