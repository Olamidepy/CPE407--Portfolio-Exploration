import { CLOUDINARY_CLOUD } from "@/lib/env";

const CLOUD = `https://res.cloudinary.com/${CLOUDINARY_CLOUD}`;

/**
 * Build a Cloudinary image URL. f_auto serves HEIC uploads as JPG, WebP or AVIF.
 * Pass extra transforms such as "c_fill,g_auto,w_800,h_600".
 */
export function cld(id: string, transforms = "") {
  const t = ["f_auto", "q_auto", transforms].filter(Boolean).join(",");
  return `${CLOUD}/image/upload/${t}/${id}`;
}

export function cldVideo(id: string, transforms = "q_auto") {
  return `${CLOUD}/video/upload/${transforms}/${id}`;
}

/** Sharpened, colour-corrected version used for the portrait in the hero. */
export function cldSharp(id: string, transforms: string) {
  return `${CLOUD}/image/upload/${transforms}/e_improve,e_sharpen:80/f_auto,q_auto:best/${id}`;
}

/** Hero slides: sharpened, auto format and quality, sized for fast first paint. */
export function cldHero(id: string, transforms: string) {
  return `${CLOUD}/image/upload/${transforms}/e_sharpen:80/f_auto,q_auto/${id}`;
}
