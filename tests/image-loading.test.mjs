import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import test from "node:test";
import sharp from "sharp";

const root = new URL("../", import.meta.url);
const output = [".vercel/output/static/index.html", "dist/client/index.html", "dist/index.html"]
  .map((path) => new URL(path, root)).find(existsSync);
assert.ok(output, "Run pnpm build before the image loading tests");
const html = await readFile(output, "utf8");
const manifest = JSON.parse(await readFile(new URL("src/data/optimized-images.json", root), "utf8"));
const images = html.match(/<img\b[^>]*>/gi) ?? [];

test("the initial HTML exposes a visible, high-priority hero without JavaScript", () => {
  const hero = html.match(/<section id="hero">([\s\S]*?)<\/section>/)?.[1];
  assert.ok(hero, "Hero must be server rendered");
  assert.match(hero, /Hi,/);
  const image = hero.match(/<img\b[^>]*>/)?.[0];
  assert.ok(image, "Hero image must not wait for a client-only avatar");
  assert.match(image, /loading="eager"/i);
  assert.match(image, /fetchPriority="high"/i);
  assert.match(image, /srcSet="[^"]+160w[^"]+320w[^"]+480w/i);
  assert.match(image, /sizes="[^"]+"/);
  assert.doesNotMatch(hero, /opacity:\s*0(?:;|"|\s)/);
  assert.doesNotMatch(image, /src="\/photos\/jonathan-headshot.png"/);
});

test("lower-page images and the PDF do not eagerly compete with the hero", () => {
  assert.ok(images.length > 10, "Homepage sections must still render");
  assert.equal(images.filter((image) => /loading="eager"/i.test(image)).length, 1);
  assert.ok(images.every((image) => /loading="(?:eager|lazy)"/i.test(image)));
  assert.match(html, /<iframe\b[^>]*loading="lazy"/i);
});

test("both portraits stay under 30 KB at 320px and have valid responsive variants", async () => {
  for (const src of ["/photos/jonathan-headshot.png", "/pfp2.jpg"]) {
    const image = manifest[src];
    assert.equal(image.width, 320);
    assert.equal(image.height, 320);
    assert.ok((await stat(new URL(`public${image.src}`, root))).size < 30_000);
    for (const variant of image.srcSet.split(", ")) {
      const [url, descriptor] = variant.split(" ");
      const metadata = await sharp(new URL(`public${url}`, root).pathname).metadata();
      assert.equal(metadata.format, "webp");
      assert.equal(`${metadata.width}w`, descriptor);
      assert.equal(metadata.width, metadata.height);
    }
  }
});

test("optimized assets reserve dimensions and use fingerprinted names", async () => {
  for (const image of Object.values(manifest)) {
    assert.ok(image.width > 0 && image.height > 0);
    assert.match(image.src, /-[a-f0-9]{12}-\d+\.webp$/);
    for (const variant of image.srcSet.split(", ")) {
      const [url, descriptor] = variant.split(" ");
      const metadata = await sharp(new URL(`public${url}`, root).pathname).metadata();
      assert.equal(`${metadata.width}w`, descriptor);
    }
  }
});
