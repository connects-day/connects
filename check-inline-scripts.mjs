import { readdir, readFile } from 'node:fs/promises';
import vm from 'node:vm';
const root = new URL('../public/', import.meta.url);
const files = (await readdir(root)).filter(name => name.endsWith('.html'));
let checked = 0;
for (const file of files) {
 const html = await readFile(new URL(file, root), 'utf8');
 const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
 for (let i=0;i<scripts.length;i++) { const [,attrs,source]=scripts[i]; if (/\bsrc\s*=/.test(attrs)||!source.trim()) continue; try { new vm.Script(source,{filename:`${file}#inline-${i+1}`}); checked++; } catch(error) { console.error(`Syntax error in ${file} inline script ${i+1}: ${error.message}`); process.exitCode=1; } }
}
if (!process.exitCode) console.log(`Checked ${checked} inline JavaScript block(s) across ${files.length} HTML page(s).`);
