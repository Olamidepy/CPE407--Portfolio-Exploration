import { CLOUDINARY_CLOUD } from "@/lib/env";

const CLOUD = `https://res.cloudinary.com/${CLOUDINARY_CLOUD}`;

/** Photos added by link from another site are stored as full addresses and used as they are. */
const isUrl = (id: string) => /^https?:\/\//i.test(id);

/**
 * Turns a pasted link into what the site stores. A link to a photo in this Cloudinary account
 * becomes its ID, so the site can resize and compress it; any other link is kept as it is.
 */
export function fromLink(link: string) {
  const url = link.trim();
  const m = url.match(/^https?:\/\/res\.cloudinary\.com\/([^/]+)\/image\/upload\/(.+)$/i);
  if (!m || m[1] !== CLOUDINARY_CLOUD) return url;
  const parts = m[2].split("?")[0].split("/");
  const v = parts.findIndex((p) => /^v\d+$/.test(p));
  if (v >= 0) return parts.slice(v).join("/");
  // No version in the link: drop leading transformation segments such as "c_fill,w_800".
  while (parts.length > 1 && /^[a-z]{1,3}_[^/]*$/.test(parts[0])) parts.shift();
  return parts.join("/");
}

/**
 * Build a Cloudinary image URL. f_auto serves HEIC uploads as JPG, WebP or AVIF.
 * Pass extra transforms such as "c_fill,g_auto,w_800,h_600".
 */
export function cld(id: string, transforms = "") {
  if (isUrl(id)) return id;
  const t = ["f_auto", "q_auto", transforms].filter(Boolean).join(",");
  return `${CLOUD}/image/upload/${t}/${id}`;
}

export function cldVideo(id: string, transforms = "q_auto") {
  return `${CLOUD}/video/upload/${transforms}/${id}`;
}

/** Sharpened, colour-corrected version used for the portrait in the hero. */
export function cldSharp(id: string, transforms: string) {
  if (isUrl(id)) return id;
  return `${CLOUD}/image/upload/${transforms}/e_improve,e_sharpen:80/f_auto,q_auto:best/${id}`;
}

/** Hero slides: sharpened, auto format and quality, sized for fast first paint. */
export function cldHero(id: string, transforms: string) {
  if (isUrl(id)) return id;
  return `${CLOUD}/image/upload/${transforms}/e_sharpen:80/f_auto,q_auto/${id}`;
}
