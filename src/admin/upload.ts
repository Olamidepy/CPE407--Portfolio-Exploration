import { CLOUDINARY_CLOUD, CLOUDINARY_PRESET } from "@/lib/env";

export const canUpload = Boolean(CLOUDINARY_PRESET);

/** Largest file accepted from the computer, before it is shrunk. Phone photos are 3 to 15 MB. */
export const MAX_INPUT_MB = 25;
/** Longest side, in pixels, of what is sent to Cloudinary. Enough for a full-screen slide. */
export const MAX_SIDE = 2400;
/** Largest file sent to Cloudinary after shrinking (the free plan allows 10 MB). */
const MAX_UPLOAD_MB = 10;

/**
 * Shrinks a photo in the browser to at most MAX_SIDE pixels and re-saves it as a JPEG at
 * 85% quality, so a 12 MB phone photo uploads as roughly 1 MB. Files the browser cannot
 * read (HEIC on most computers) are sent unchanged and Cloudinary converts them.
 */
async function shrink(file: File): Promise<Blob> {
  if (file.type === "image/gif" || file.type === "image/svg+xml") return file;
  try {
    const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
    if (scale === 1 && file.size < 1.5 * 1024 * 1024) {
      bmp.close();
      return file;
    }
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    bmp.close();
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.85));
    return blob && blob.size < file.size ? blob : file;
  } catch {
    return file;
  }
}

/**
 * Uploads one image to Cloudinary with the unsigned preset and returns the ID the site uses
 * (for example "v1796223840/adesoba/photo"). Reports progress from 0 to 1.
 */
export async function uploadImage(file: File, onProgress?: (p: number) => void): Promise<string> {
  if (!CLOUDINARY_PRESET) throw new Error("Uploads are not set up yet. Paste a link instead.");
  if (!file.type.startsWith("image/") && !/\.(heic|heif)$/i.test(file.name)) throw new Error(`${file.name} is not an image.`);
  if (file.size > MAX_INPUT_MB * 1024 * 1024) throw new Error(`${file.name} is larger than ${MAX_INPUT_MB} MB.`);
  const data = await shrink(file);
  if (data.size > MAX_UPLOAD_MB * 1024 * 1024) throw new Error(`${file.name} is still larger than ${MAX_UPLOAD_MB} MB. Try a smaller photo.`);

  return new Promise((resolve, reject) => {
    const form = new FormData();
    form.append("file", data, file.name.replace(/\.\w+$/, "") + (data === file ? "" : ".jpg"));
    form.append("upload_preset", CLOUDINARY_PRESET);
    form.append("folder", "adesoba");

    const xhr = new XMLHttpRequest();
    xhr.open("POST", `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD}/image/upload`);
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress?.(e.loaded / e.total);
    xhr.onload = () => {
      try {
        const res = JSON.parse(xhr.responseText) as { public_id?: string; version?: number; error?: { message: string } };
        if (xhr.status >= 200 && xhr.status < 300 && res.public_id) resolve(`v${res.version}/${res.public_id}`);
        else reject(new Error(res.error?.message ?? `Upload failed (${xhr.status}).`));
      } catch {
        reject(new Error(`Upload failed (${xhr.status}).`));
      }
    };
    xhr.onerror = () => reject(new Error("Upload failed. Check the internet connection."));
    xhr.send(form);
  });
}
