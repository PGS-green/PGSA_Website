import { asset } from "../data";

const MAX = 1280;

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

const watermark = (ctx, logo, width, height) => {
  const w = Math.max(44, Math.round(width * 0.11));
  const h = Math.round((w * logo.naturalHeight) / logo.naturalWidth);
  const gap = Math.round(width * 0.022);
  ctx.save();
  ctx.globalAlpha = 0.42;
  ctx.shadowColor = "rgba(0,0,0,.6)";
  ctx.shadowBlur = 2;
  ctx.drawImage(logo, width - w - gap, height - h - gap, w, h);
  ctx.restore();
};

/* Runs in the browser, so the original file never leaves the computer: only
   this smaller, watermarked copy is uploaded. Redrawing also strips hidden
   details such as the GPS position. */
export const preparePhoto = async (file) => {
  let bitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    throw new Error(`${file.name} could not be opened. Please use a JPG, PNG or WebP photo.`);
  }
  const scale = Math.min(1, MAX / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  watermark(ctx, await loadImage(asset("logo-light.png")), canvas.width, canvas.height);

  // The storage bucket refuses anything over 1 MB.
  for (const quality of [0.8, 0.6, 0.4]) {
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
    if (blob && blob.size < 1_000_000) return { blob, src: URL.createObjectURL(blob) };
  }
  throw new Error(`${file.name} is too detailed to publish. Please try another photo.`);
};
