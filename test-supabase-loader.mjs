import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
const source = await readFile(new URL('../public/supabase-loader.js', import.meta.url), 'utf8');
const tick = () => new Promise(resolve => setImmediate(resolve));
async function runScenario(mode) {
  const scripts = [];
  const window = { dispatchEvent() {}, CONNECTS_SUPABASE_ERROR: null };
  const document = { createElement: () => ({ remove() {}, set src(v) { this._src = v; }, get src() { return this._src; } }), head: { appendChild(script) { scripts.push(script); } } };
  const context = { window, document, console: { error() {} }, setTimeout, clearTimeout, CustomEvent: class CustomEvent { constructor(type, init) { this.type = type; this.detail = init?.detail; } } };
  vm.runInNewContext(source, context, { filename: 'supabase-loader.js' });
  await tick();
  if (mode === 'fallback') {
    if (scripts.length !== 1) throw new Error('Primary SDK source was not requested.');
    scripts[0].onerror();
    await tick();
    if (scripts.length !== 2) throw new Error('Fallback SDK source was not requested.');
    window.supabase = { createClient() {} };
    scripts[1].onload();
    const ready = await window.CONNECTS_SUPABASE_READY;
    if (ready !== true) throw new Error('Fallback SDK source did not resolve readiness.');
  } else {
    scripts[0].onerror();
    await tick();
    scripts[1].onerror();
    const ready = await window.CONNECTS_SUPABASE_READY;
    if (ready !== false || !window.CONNECTS_SUPABASE_ERROR) throw new Error('SDK failure was not surfaced cleanly.');
  }
}
await runScenario('fallback');
await runScenario('unavailable');
console.log('Supabase loader tests passed: primary failure → fallback success; all sources unavailable → controlled failure.');
