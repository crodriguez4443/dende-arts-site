// Las imágenes de markdown sin texto alternativo (![](...)) salen del build sin
// atributo alt y los lectores de pantalla leen el nombre del archivo. Al final
// del build se les agrega alt="" (decorativas). Las que ya tienen alt no cambian.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(p);
    else if (entry.name.endsWith('.html')) yield p;
  }
}

export default function imgAlt() {
  return {
    name: 'dende-img-alt',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const root = fileURLToPath(dir);
        for await (const file of htmlFiles(root)) {
          const html = await readFile(file, 'utf8');
          const out = html.replace(/<img\b(?![^>]*\salt(?:\s*=|[\s>/]))([^>]*)>/gi, '<img alt=""$1>');
          if (out !== html) await writeFile(file, out);
        }
      },
    },
  };
}
