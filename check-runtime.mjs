import { readdir, readFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const root = dirname(fileURLToPath(import.meta.url));
const publicDir = join(root, '..', 'public');
const app = await readFile(join(publicDir, 'app.js'), 'utf8');
const appCheck = spawnSync(process.execPath, ['--input-type=module', '--check'], { input: app, encoding: 'utf8' });
if (appCheck.status !== 0) {
  console.error('ES module syntax check failed for public/app.js');
  console.error(appCheck.stderr || appCheck.stdout);
  process.exitCode = 1;
} else console.log('ES module syntax: public/app.js passed.');
const loader = await readFile(join(publicDir, 'supabase-loader.js'), 'utf8');
const loaderCheck = spawnSync(process.execPath, ['--check'], { input: loader, encoding: 'utf8' });
if (loaderCheck.status !== 0) { console.error('JavaScript syntax check failed for public/supabase-loader.js'); console.error(loaderCheck.stderr || loaderCheck.stdout); process.exitCode = 1; }
else console.log('JavaScript syntax: public/supabase-loader.js passed.');
const failsafe = await readFile(join(publicDir, 'workspace-failsafe.js'), 'utf8');
const failsafeCheck = spawnSync(process.execPath, ['--check'], { input: failsafe, encoding: 'utf8' });
if (failsafeCheck.status !== 0) {
  console.error('JavaScript syntax check failed for public/workspace-failsafe.js');
  console.error(failsafeCheck.stderr || failsafeCheck.stdout);
  process.exitCode = 1;
} else console.log('JavaScript syntax: public/workspace-failsafe.js passed.');
const htmlFiles = (await readdir(publicDir)).filter(name => name.endsWith('.html'));
let versionRefs = 0;
for (const name of htmlFiles) {
  const html = await readFile(join(publicDir, name), 'utf8');
  for (const match of html.matchAll(/(?:app\.js|workspace-experience\.css|workspace-failsafe\.js|supabase-loader\.js|config\.js)\?v=([\d.]+)/g)) {
    versionRefs++;
    if (match[1] !== '1.44') {
      console.error(`${name}: stale cache version ${match[1]} (expected 1.44)`);
      process.exitCode = 1;
    }
  }
}
if (!process.exitCode) console.log(`Cache references: ${versionRefs} references across ${htmlFiles.length} HTML pages checked.`);
