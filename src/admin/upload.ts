import { CLOUDINARY_CLOUD, CLOUDINARY_PRESET } from "@/lib/env";

export const canUpload = Boolean(CLOUDINARY_PRESET);

const MAX_MB = 10;

/**
 * Uploads one image to Cloudinary with the unsigned preset and returns the ID the site uses
 * (for example "v1796223840/adesoba/photo"). Reports progress from 0 to 1.
 */
export function uploadImage(file: File, onProgress?: (p: number) => void): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!CLOUDINARY_PRESET) return reject(new Error("Photo uploads are not set up yet. Add the Cloudinary upload preset."));
    if (!file.type.startsWith("image/") && !/\.(heic|heif)$/i.test(file.name)) return reject(new Error(`${file.name} is not an image.`));
    if (file.size > MAX_MB * 1024 * 1024) return reject(new Error(`${file.name} is larger than ${MAX_MB} MB.`));

    const form = new FormData();
    form.append("file", file);
    form.append("upload_preset", CLOUDINARY_PRESET);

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
