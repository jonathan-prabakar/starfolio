import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = new URL("../", import.meta.url);
const output = new URL("public/optimized-images/", root);
const images = [
  { src: "/photos/jonathan-headshot.png", name: "headshot", widths: [160, 320, 480], square: true },
  { src: "/pfp2.jpg", name: "contact", widths: [160, 320, 480], square: true },
  { src: "/research/cs-cure-presentation.webp", name: "research", widths: [480, 768, 1280] },
  { src: "/photos/sbdcnet-team-photo.webp", name: "sbdcnet-team", widths: [480, 768, 960] },
  { src: "/photos/grads-4c.webp", name: "grads-4c", widths: [40, 80, 120] },
  { src: "/photos/Screenshot 2026-08-03 at 7.30.21\u202fAM.png", name: "care-ai", widths: [40, 80, 120] },
  { src: "/photos/codepath_logo.jpeg", name: "codepath", widths: [40, 80, 120] },
  { src: "/photos/images.jpeg", name: "math-include", widths: [40, 80, 120] },
];

await mkdir(output, { recursive: true });
const manifest = {};

for (const image of images) {
  const input = await readFile(new URL(`public${image.src}`, root));
  const variants = [];
  for (const width of image.widths) {
    const options = { width, height: image.square ? width : undefined, fit: "cover", position: "centre" };
    const hash = createHash("sha256")
      .update(input)
      .update(JSON.stringify({ ...options, quality: 82, sharp: sharp.versions.sharp, vips: sharp.versions.vips, webp: sharp.versions.webp }))
      .digest("hex").slice(0, 12);
    const filename = `${image.name}-${hash}-${width}.webp`;
    const { data, info } = await sharp(input).rotate().resize(options).webp({ quality: 82 }).toBuffer({ resolveWithObject: true });
    await writeFile(new URL(filename, output), data);
    variants.push({ src: `/optimized-images/${filename}`, width: info.width, height: info.height });
  }
  const fallback = variants[1];
  manifest[image.src] = {
    ...fallback,
    srcSet: variants.map((variant) => `${variant.src} ${variant.width}w`).join(", "),
  };
}

await writeFile(new URL("src/data/optimized-images.json", root), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Generated responsive WebP assets for ${images.length} images in ${fileURLToPath(output)}`);
