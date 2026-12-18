my personal portfolio @ https://jonathanprabakar.vercel.app/

## Image loading

`pnpm dev`, `pnpm build`, and `pnpm check` prepare responsive WebP images from the originals in `public/`. The generated files and manifest are ignored by Git; builds regenerate them automatically. Keep the original files as inputs and add new variants in `scripts/optimize-images.mjs`.

The homepage is prerendered and hydrated with `client:load`. `ResponsiveImage` uses the generated metadata and defaults to lazy loading. Only the hero portrait opts into eager, high-priority loading. Optimized filenames include a content/settings hash and receive immutable caching on Vercel.

Validate changes with:

```sh
pnpm check
pnpm build
pnpm test:images
```
