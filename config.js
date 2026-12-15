// CONNECTCS public browser configuration.
// Set these two values from Supabase > Project Settings > API.
// Use the Publishable key (sb_publishable_...) or legacy anon key only.
// NEVER put service_role, secret keys, database passwords or private API keys here.
window.CONNECTCS_CONFIG = {
  SUPABASE_URL: "YOUR_SUPABASE_PROJECT_URL",
  SUPABASE_PUBLISHABLE_KEY: "YOUR_SUPABASE_PUBLISHABLE_KEY",
  // Backward-compatible alias if your existing deployment uses the legacy anon key:
  SUPABASE_ANON_KEY: "YOUR_SUPABASE_ANON_KEY",
  SITE_URL: "https://connects.day"
};
