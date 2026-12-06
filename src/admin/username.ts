/**
 * Admins sign in with a username. Supabase Auth needs an email, so each username maps to an
 * address on example.com, a domain reserved for this kind of use that never receives mail.
 * A full email address typed in the box is used as it is.
 */
export const LOGIN_DOMAIN = "example.com";

export const toLoginEmail = (name: string) => {
  const n = name.trim().toLowerCase();
  return n.includes("@") ? n : `${n}@${LOGIN_DOMAIN}`;
};

/** "adesoba@example.com" becomes "Adesoba"; real email addresses are shown in full. */
export const displayName = (email?: string) => {
  if (!email) return "";
  const [user, domain] = email.split("@");
  return domain === LOGIN_DOMAIN ? user.charAt(0).toUpperCase() + user.slice(1) : email;
};
