import { readdir, readFile, access } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');
const files = (await readdir(pub)).filter(x => x.endsWith('.html'));
const errors = [];
const routeMap = new Map(files.map(f => [f.replace(/\.html$/, ''), f]));
routeMap.set('', 'index.html');
for (const file of files) {
  const html = await readFile(join(pub, file), 'utf8');
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(x => x[1]);
  const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
  for (const id of [...new Set(duplicates)]) errors.push(`${file}: duplicate static id "${id}"`);
  for (const [, src] of html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi)) {
    if (/^(https?:)?\/\//i.test(src) || src.startsWith('data:')) continue;
    const clean = src.split('?')[0].replace(/^\//, '');
    try { await access(join(pub, clean)); } catch { errors.push(`${file}: missing script asset ${src}`); }
  }
  for (const [, href] of html.matchAll(/<link\b[^>]*\bhref=["']([^"']+\.css(?:\?[^"']*)?)["'][^>]*>/gi)) {
    if (/^(https?:)?\/\//i.test(href)) continue;
    const clean = href.split('?')[0].replace(/^\//, '');
    try { await access(join(pub, clean)); } catch { errors.push(`${file}: missing stylesheet ${href}`); }
  }
  for (const [, href] of html.matchAll(/\bhref=["'](\/(?:[a-z0-9-]+)\/?)(?:\?[^"']*)?["']/gi)) {
    const route = href.replace(/^\//, '').replace(/\/$/, '');
    if (route && !routeMap.has(route) && !['#'].includes(route)) errors.push(`${file}: internal route has no matching page: ${href}`);
  }
}
const config = await readFile(join(pub, 'config.js'), 'utf8');
const assignedValues = [...config.matchAll(/(?:SUPABASE_[A-Z_]+)\s*:\s*[\"']([^\"']+)[\"']/g)].map(x => x[1]);
if (assignedValues.some(value => /service_role|sb_secret_/i.test(value))) errors.push('public/config.js: private/service-role credential pattern found');
if (!/SUPABASE_URL\s*:\s*["']https:\/\//.test(config)) errors.push('public/config.js: Supabase URL is missing or invalid');
if (!/SUPABASE_(?:PUBLISHABLE_KEY|ANON_KEY)\s*:\s*["'][^"']+["']/.test(config)) errors.push('public/config.js: public Supabase key is missing');
if (errors.length) { console.error(errors.map(x => `FAIL ${x}`).join('\n')); process.exit(1); }
console.log(`Integrity checks passed: ${files.length} HTML pages, static IDs, local script/style assets, internal page routes and public-key hygiene.`);
