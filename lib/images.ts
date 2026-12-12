// Image resolver. Drop a new image into public/images using the name from the prompt list
// (as .png, .jpg or .webp) and the site uses it automatically on the next deploy.
// If a page-specific image does not exist yet, the fallback image is used instead.
// Runs at build time on the server only.

import fs from 'fs';
import path from 'path';

const DIR = path.join(process.cwd(), 'public', 'images');
const EXTS = ['png', 'jpg', 'jpeg', 'webp'];
const cache = new Map<string, string | null>();

function find(name: string): string | null {
  if (cache.has(name)) return cache.get(name)!;
  let hit: string | null = null;
  for (const ext of EXTS) {
    if (fs.existsSync(path.join(DIR, `${name}.${ext}`))) { hit = `/images/${name}.${ext}`; break; }
  }
  cache.set(name, hit);
  return hit;
}

export function img(name: string, fallback?: string): string {
  return find(name) || (fallback ? find(fallback) : null) || '/opengraph-image.png';
}
