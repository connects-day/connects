/* CONNECTS.DAY V1.44 — resilient Supabase UMD loader for standalone workspace pages.
   Uses only the public SDK build. No credentials are embedded in this file. */
(() => {
  if (window.CONNECTS_SUPABASE_READY) return;
  const sources = [
    'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2',
    'https://unpkg.com/@supabase/supabase-js@2/dist/umd/supabase.js'
  ];
  const load = (src, timeoutMs = 10000) => new Promise((resolve, reject) => {
    const script = document.createElement('script');
    let settled = false;
    const finish = (error) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      script.onload = script.onerror = null;
      if (error) { script.remove(); reject(error); }
      else if (window.supabase?.createClient) resolve(true);
      else { script.remove(); reject(new Error('Supabase SDK loaded without its browser client.')); }
    };
    const timer = setTimeout(() => finish(new Error('Supabase SDK load timed out.')), timeoutMs);
    script.src = src;
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.onload = () => finish();
    script.onerror = () => finish(new Error('Supabase SDK source could not be reached.'));
    document.head.appendChild(script);
  });
  window.CONNECTS_SUPABASE_READY = (async () => {
    if (window.supabase?.createClient) return true;
    const errors = [];
    for (const src of sources) {
      try { await load(src); return true; }
      catch (error) { errors.push(error); }
    }
    const error = new Error('The secure account service could not be loaded. Check your connection and retry.');
    error.causes = errors.map(item => item?.message || String(item));
    window.CONNECTS_SUPABASE_ERROR = error;
    window.dispatchEvent(new CustomEvent('connects:supabase-unavailable', { detail: error }));
    console.error('[CONNECTS.DAY] Supabase SDK unavailable.', error.causes);
    return false;
  })();
})();
