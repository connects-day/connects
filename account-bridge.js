/* CONNECTS.DAY account bridge — additive only; no visual overrides. */
(() => {
  const cfg = window.CONNECTCS_CONFIG || {};
  const url = cfg.SUPABASE_URL;
  const key = cfg.SUPABASE_PUBLISHABLE_KEY || cfg.SUPABASE_ANON_KEY;
  const loginPath = "/login.html";
  const workspacePath = "/member-workspace.html";
  const isLogin = location.pathname.endsWith("/login.html");
  const isWorkspace = location.pathname.endsWith(workspacePath);

  const setJoinTarget = (signedIn) => {
    document.querySelectorAll('a.cd-join, a.home-join, a.mobile-join-link, a.demo-secondary')
      .forEach(a => {
        a.href = signedIn ? workspacePath : loginPath;
        if (a.classList.contains("cd-join") || a.classList.contains("home-join")) {
          const text = signedIn ? "My workspace" : "Join connects.day";
          const span = a.querySelector("span");
          a.childNodes.forEach(n => { if (n.nodeType === Node.TEXT_NODE && n.textContent.trim()) n.textContent = text + " "; });
          if (!a.childNodes.length || !Array.from(a.childNodes).some(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim())) {
            a.insertBefore(document.createTextNode(text + " "), span || null);
          }
        }
      });
  };

  const boot = async () => {
    if (!url || !key || url.includes("YOUR_") || key.includes("YOUR_")) {
      setJoinTarget(false);
      if (isWorkspace) location.replace(loginPath + "?next=" + encodeURIComponent(workspacePath));
      return;
    }
    const ensureSupabase = async () => {
      if (window.supabase?.createClient) return;
      await new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
        s.onload = resolve; s.onerror = reject; document.head.appendChild(s);
      });
    };
    try {
      await ensureSupabase();
      const client = window.supabase.createClient(url, key);
      const { data: { session } } = await client.auth.getSession();
      setJoinTarget(!!session);
      if (isWorkspace && !session) {
        location.replace(loginPath + "?next=" + encodeURIComponent(workspacePath));
        return;
      }
      client.auth.onAuthStateChange((_event, nextSession) => setJoinTarget(!!nextSession));
    } catch (e) {
      setJoinTarget(false);
      if (isWorkspace) location.replace(loginPath + "?next=" + encodeURIComponent(workspacePath));
    }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
  else boot();
})();
