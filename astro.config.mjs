import { defineConfig } from 'astro/config';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

// Include a matching preview with every release, even on hosts without Python.
const pdf = readFileSync(new URL('./public/cv.pdf', import.meta.url));
const preview = JSON.parse(readFileSync(new URL('./src/data/cv.json', import.meta.url), 'utf8'));
if (createHash('sha256').update(pdf).digest('hex') !== preview.digest) {
  throw new Error('CV preview is out of date. Run python3 scripts/render-cv.py before building.');
}

export default defineConfig({
  site: 'https://znzhang.com',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  server: { host: '127.0.0.1', port: 4321 },
});
