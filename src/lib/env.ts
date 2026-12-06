/** Settings read from Vercel environment variables (or a local .env file). */
export const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/(rest\/v1\/?)?$/, "").replace(/\/$/, "") ?? "";
export const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ?? "";
export const CLOUDINARY_CLOUD = (import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string | undefined) || "qeb7mup6";
export const CLOUDINARY_PRESET = (import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET as string | undefined) || "Adesoba";

export const hasSupabase = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
