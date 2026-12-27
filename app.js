// Load Supabase dynamically after the page shell exists so a CDN failure never leaves a blank app.
let createClient = null;

const cfg = window.CONNECTCS_CONFIG || {};
const root = document.querySelector('#app');
const routeParts = location.pathname.replace(/\/+$/, '').split('/').filter(Boolean);
const path = routeParts.length ? routeParts[routeParts.length - 1] : 'home';
const page = path === 'index.html' ? (routeParts.length > 1 ? routeParts[routeParts.length - 2] : 'home') : path.replace('.html','');
document.body.dataset.page = page;
const url = cfg.SUPABASE_URL;
const key = cfg.SUPABASE_PUBLISHABLE_KEY || cfg.SUPABASE_ANON_KEY;
const esc = (v='') => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = (minor,currency='USD') => { if (minor == null) return 'Price on request'; const amount=Number(minor); const code=/^[A-Z]{3}$/.test(String(currency||''))?String(currency):'USD'; if (!Number.isFinite(amount)) return 'Price unavailable'; try { return new Intl.NumberFormat(undefined,{style:'currency',currency:code}).format(amount/100); } catch { return `${(amount/100).toFixed(2)} ${code}`; } };
const titles = {
 'global-discovery':['Global Discovery','Discover people, releases, opportunities and ideas across the connects.day network.'],
 'fan-economy':['Fan Space','Follow the people you care about and keep your community connections in one place.'],
 'creator-studio':['Creator Studio','Manage your creator work, opportunities and professional activity.'],
 'global-entertainment':['Global Entertainment','Explore talent, music releases and opportunities across the entertainment ecosystem.'],
 'network-workspace':['Network Hub','Publish updates and connect with the wider entertainment network.'],
 'commerce-ip-market':['Commerce & IP Market','Explore published products, services and intellectual property listings.'],
 'live-experiences':['Live Experiences','Discover public events and experiences.'],
 'listing-manager':['Listing Manager','Create and manage your business listings.'],
 'platform-control':['Platform Control','Review platform operations available to your authorised account.'],
 'home':['Your Workspace','Your connected workspace for projects, opportunities and activity.'],
 'profile':['Your Profile','Manage your identity, profile photo and public-facing details.']
};
const css = `<style>
:root{--cd-bg:#050505;--cd-panel:#0b0b0b;--cd-surface:#101010;--cd-surface-2:#151515;--cd-line:#292929;--cd-line-strong:#383838;--cd-white:#f5f5f5;--cd-text:#e9e9e9;--cd-muted:#a6a6a6;--cd-subtle:#858585;--cd-ice:#aeefff;--cd-accent:#aeefff;color-scheme:dark}
html,body{background:#050505!important;color:#f5f5f5!important;font-family:Prompt,Arial,sans-serif!important;-webkit-font-smoothing:antialiased}
body:has(#app){background:#050505!important;color:#f5f5f5!important}
body:has(#app) .cd-site-header,body:has(#app) .cd-site-footer{background:#050505!important;color:#f5f5f5!important;border-color:#292929!important;box-shadow:none!important;border-radius:0!important}
body:has(#app) .cd-wordmark{font-family:Prompt,Arial,sans-serif!important;color:#f5f5f5!important;letter-spacing:-.055em!important}
body:has(#app) .cd-main-nav{gap:clamp(12px,2vw,28px)!important}
body:has(#app) .cd-main-nav a{padding:10px 2px!important;border:0!important;border-bottom:1px solid transparent!important;border-radius:0!important;background:transparent!important;color:#dedede!important;font:500 11px Prompt,Arial,sans-serif!important;letter-spacing:.045em!important;box-shadow:none!important}
body:has(#app) .cd-main-nav a:hover,body:has(#app) .cd-main-nav a[aria-current=page]{border-color:#aeefff!important;background:transparent!important;color:#aeefff!important}
body:has(#app) .cd-main-nav #member-logout{border:0!important;border-bottom:1px solid transparent!important;color:#dedede!important}
#app .cd-app{width:min(1440px,calc(100% - 64px));max-width:1440px;margin:0 auto;padding:clamp(28px,4vw,58px) 0 88px;color:#f5f5f5;font-family:Prompt,Arial,sans-serif}
#app .cd-workspace-top{display:flex;align-items:center;gap:14px;margin:0 0 30px;padding:0 0 18px;border-bottom:1px solid #292929;flex-wrap:wrap}
#app .cd-back,#app .cd-home-link{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:1px solid #383838;background:transparent;color:#f5f5f5;border-radius:2px;padding:10px 16px;font:500 12px Prompt,Arial,sans-serif;text-decoration:none;cursor:pointer;box-shadow:none}
#app .cd-back:hover,#app .cd-home-link:hover{border-color:#aeefff;color:#aeefff;background:transparent}
#app .cd-workspace-label{color:#858585;font-size:9px;letter-spacing:.16em;text-transform:uppercase;margin-right:auto}
#app .cd-kicker{color:#aeefff;font-size:10px;letter-spacing:.2em;text-transform:uppercase;font-weight:600;margin:0 0 12px}
#app .cd-app h1{font-family:Prompt,Arial,sans-serif;font-size:clamp(38px,5vw,68px);font-weight:600;line-height:.98;letter-spacing:-.065em;margin:0 0 14px;color:#f5f5f5}
#app .cd-lead{color:#b7b7b7;max-width:760px;font-size:15px;line-height:1.7;margin:0 0 34px}
#app .cd-global-nav{display:flex;gap:22px;overflow-x:auto;padding:0 0 18px;margin:0 0 22px;border-bottom:1px solid #292929;scrollbar-width:thin}
#app .cd-global-nav a{white-space:nowrap;text-decoration:none;color:#dedede;background:transparent;border:0;border-bottom:1px solid transparent;border-radius:0;padding:10px 1px;font:500 11px Prompt,Arial,sans-serif;letter-spacing:.04em}
#app .cd-global-nav a:hover,#app .cd-global-nav a[aria-current=page]{background:transparent;border-color:#aeefff;color:#aeefff}
#app .cd-status{font-size:11px;min-height:0;margin:0 0 24px;padding:15px 18px;border:1px solid #292929;background:#101010;color:#a6a6a6;line-height:1.7;border-radius:2px}
#app .cd-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:22px 0}
#app .cd-field{background:#0b0b0b;border:1px solid #353535;color:#f5f5f5;border-radius:2px;padding:13px 14px;min-width:0;width:100%;font:400 13px Prompt,Arial,sans-serif;box-shadow:none}
#app .cd-field::placeholder{color:#858585;opacity:1}
#app .cd-field:focus{outline:0;border-color:#aeefff;box-shadow:0 0 0 3px #aeefff20}
#app .cd-search{flex:1 1 260px}
#app .cd-btn{border:1px solid #f1f1f1;background:#f1f1f1;color:#050505;padding:11px 18px;font:600 12px Prompt,Arial,sans-serif;cursor:pointer;border-radius:2px;box-shadow:none;transition:background .18s ease,color .18s ease,border-color .18s ease}
#app .cd-btn:hover{background:#aeefff;border-color:#aeefff;color:#050505;transform:none;box-shadow:none}
#app .cd-btn.alt{background:#151515;color:#f5f5f5;border-color:#383838}
#app .cd-btn.alt:hover{background:#101b20;color:#aeefff;border-color:#aeefff}
#app .cd-btn:disabled{opacity:.45;cursor:wait}
#app .cd-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:18px}
#app .cd-card{background:#101010;border:1px solid #292929;padding:22px;min-width:0;border-radius:2px;box-shadow:none;transition:border-color .18s ease}
#app .cd-card:hover{border-color:#555;transform:none;box-shadow:none}
#app .cd-card h3{font-size:19px;line-height:1.25;letter-spacing:-.025em;margin:9px 0;color:#f5f5f5;font-weight:500}
#app .cd-meta{color:#aeefff;font-size:10px;letter-spacing:.15em;text-transform:uppercase}
#app .cd-card p{color:#a6a6a6;font-size:13px;line-height:1.7;overflow-wrap:anywhere}
#app .cd-empty{border:1px solid #292929;background:#101010;padding:20px;color:#a6a6a6;line-height:1.7;border-radius:2px}
#app .cd-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin:22px 0 28px;padding:0;border:0;background:transparent;border-radius:0;box-shadow:none}
#app .cd-form label{display:grid;gap:8px;color:#d9dfe2;font-size:11px;letter-spacing:.02em}
#app .cd-form .wide{grid-column:1/-1}
#app .cd-section{margin-top:38px}
#app .cd-section h2{font-size:clamp(20px,2vw,26px);font-weight:500;letter-spacing:-.03em;margin:0 0 16px;color:#f5f5f5}
#app .cd-link{color:#aeefff;text-decoration:none}
#app .cd-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}
#app .cd-accent-pink{color:#aeefff!important}
#app .cd-accent-pink-soft{background:#101b20!important;border-color:#aeefff!important}
@media(max-width:900px){#app .cd-app{width:min(100% - 40px,1440px)}#app .cd-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:600px){#app .cd-app{width:calc(100% - 36px);padding:26px 0 60px}#app .cd-grid,#app .cd-form{grid-template-columns:1fr}#app .cd-form .wide{grid-column:auto}#app .cd-global-nav{gap:16px;margin-left:0;margin-right:0;padding-left:0;padding-right:0}#app .cd-workspace-top{gap:8px}#app .cd-workspace-label{font-size:8px}#app .cd-back,#app .cd-home-link{padding:9px 11px;font-size:11px}}
@media(prefers-reduced-motion:reduce){#app *{scroll-behavior:auto!important;transition:none!important;animation:none!important}}

/* V1.32 — single application design system derived from the untouched landing page.
   This layer standardizes every non-landing route without changing app behavior. */
:root{
  color-scheme:dark!important;
  --cd-bg:#050505;--cd-panel:#0b0b0b;--cd-surface:#101010;--cd-surface-2:#151515;
  --cd-line:#292929;--cd-line-strong:#383838;--cd-white:#f5f5f5;--cd-text:#e9e9e9;
  --cd-muted:#a6a6a6;--cd-subtle:#858585;--cd-ice:#aeefff;--cd-accent:#aeefff;
  --cd-radius:2px;
}
html,body{background:#050505!important;color:#f5f5f5!important;font-family:Prompt,Arial,sans-serif!important;-webkit-font-smoothing:antialiased}
body{overflow-x:hidden}
body :where(h1,h2,h3,h4,h5,h6,strong,b){color:#f5f5f5}
body :where(p,li,.muted,.description,.subtext,.lede,.helper-text,.hint,.field small,.meta,.small-copy){color:#a6a6a6}
body :where(a){color:inherit;text-decoration-color:#555}
body :where(a:hover){color:#aeefff!important}

/* Global header: editorial wordmark and simple text navigation, never pill menus. */
body:not(.cd-landing-page) :where(.cd-site-header,.site-header,.premium-nav,.home-nav,.topbar,.top-bar,header){
 background:#050505!important;color:#f5f5f5!important;border:0!important;border-bottom:1px solid #292929!important;
 border-radius:0!important;box-shadow:none!important;backdrop-filter:none!important
}
body:not(.cd-landing-page) :where(.cd-header-inner,.header-inner,.topbar-inner){
 width:min(1440px,calc(100% - 64px))!important;min-height:82px!important;margin:0 auto!important;
 display:flex!important;align-items:center!important;justify-content:space-between!important;gap:24px!important
}
body:not(.cd-landing-page) :where(.cd-wordmark,.wordmark,.brand,.home-wordmark,.cd-footer-brand){
 color:#f5f5f5!important;font-family:Prompt,Arial,sans-serif!important;font-weight:600!important;
 letter-spacing:-.055em!important;text-decoration:none!important
}
body:not(.cd-landing-page) :where(.cd-main-nav,.main-nav,.internal-nav,.header-actions){
 display:flex!important;align-items:center!important;gap:clamp(14px,2.2vw,34px)!important;margin-left:auto!important
}
body:not(.cd-landing-page) :where(.cd-main-nav a,.main-nav a,.internal-nav a,.header-actions a,.premium-nav a){
 display:inline-flex!important;align-items:center!important;justify-content:center!important;min-height:34px!important;
 padding:7px 0!important;background:transparent!important;color:#dedede!important;
 border:0!important;border-bottom:1px solid transparent!important;border-radius:0!important;
 box-shadow:none!important;font:400 11px Prompt,Arial,sans-serif!important;letter-spacing:.045em!important;
 text-decoration:none!important;white-space:nowrap!important
}
body:not(.cd-landing-page) :where(.cd-main-nav a:hover,.main-nav a:hover,.internal-nav a:hover,.header-actions a:hover,
.cd-main-nav a[aria-current=page],.main-nav a[aria-current=page]){
 color:#aeefff!important;border-bottom-color:#aeefff!important;background:transparent!important
}
body:not(.cd-landing-page) :where(.cd-main-nav .cd-join,.home-nav .home-join,.header-actions .join,.header-actions .primary){
 min-height:42px!important;padding:0 19px!important;border:1px solid #aeefff!important;
 color:#f5f5f5!important;background:transparent!important;border-radius:2px!important
}
body:not(.cd-landing-page) :where(.cd-main-nav .cd-join:hover,.home-nav .home-join:hover,.header-actions .join:hover){
 color:#050505!important;background:#aeefff!important
}
body:not(.cd-landing-page) :where(.cd-menu-toggle){background:transparent!important;border:0!important;border-radius:0!important;color:#f5f5f5!important}

/* Consistent page canvas and title hierarchy. */
body:not(.cd-landing-page) :where(main,.wrap,.container,.container-wide,.content,.page-content,.workspace,.dashboard,.shell){
 color:#f5f5f5
}
body:not(.cd-landing-page) :where(.wrap,.container,.container-wide,.content,.page-content){max-width:1440px}
body:not(.cd-landing-page) :where(.cd-app){width:min(1440px,calc(100% - 64px))!important;max-width:1440px!important;margin:0 auto!important;padding:42px 0 88px!important}
body:not(.cd-landing-page) :where(h1,.page-title,.intro h1){font-family:Prompt,Arial,sans-serif!important;font-weight:600!important;
 letter-spacing:-.065em!important;line-height:.98!important;color:#f5f5f5!important}
body:not(.cd-landing-page) :where(.eyebrow,.kicker,.cd-kicker,.cd-meta,.status,.type,.section-label,.overline,.intro .eyebrow){
 color:#aeefff!important;letter-spacing:.16em!important;text-transform:uppercase
}
body:not(.cd-landing-page) :where(.intro p,.lede,.subtitle,.page-description,.intro .muted,.cd-lead){color:#b7b7b7!important;line-height:1.7!important}
body:not(.cd-landing-page) :where(.section-title,h2.section-title,.cd-section h2){font-weight:500!important;letter-spacing:-.035em!important;color:#f5f5f5!important}
body:not(.cd-landing-page) :where(hr,.divider,.section-divider){border-color:#292929!important}

/* Page-level controls and secondary navigation. */
body:not(.cd-landing-page) :where(.cd-workspace-top,.page-toolbar,.page-top,.workspace-top){
 display:flex!important;align-items:center!important;gap:14px!important;flex-wrap:wrap!important;
 padding:0 0 18px!important;margin:0 0 30px!important;border:0!important;border-bottom:1px solid #292929!important;
 background:transparent!important;border-radius:0!important;box-shadow:none!important
}
body:not(.cd-landing-page) :where(.cd-back,.cd-home-link,.back-link,.workspace-link){
 display:inline-flex!important;align-items:center!important;gap:8px!important;min-height:42px!important;
 padding:9px 15px!important;background:transparent!important;color:#f5f5f5!important;
 border:1px solid #383838!important;border-radius:2px!important;box-shadow:none!important;text-decoration:none!important
}
body:not(.cd-landing-page) :where(.cd-back:hover,.cd-home-link:hover,.back-link:hover,.workspace-link:hover){border-color:#aeefff!important;color:#aeefff!important}
body:not(.cd-landing-page) :where(.cd-workspace-label){color:#858585!important;font-size:9px!important;letter-spacing:.16em!important;text-transform:uppercase!important}
body:not(.cd-landing-page) :where(.cd-global-nav,.page-tabs,.section-tabs,.workspace-tabs){
 display:flex!important;align-items:center!important;gap:clamp(16px,2vw,28px)!important;flex-wrap:wrap!important;
 padding:0 0 17px!important;margin:0 0 23px!important;border:0!important;border-bottom:1px solid #292929!important;
 background:transparent!important;border-radius:0!important;box-shadow:none!important
}
body:not(.cd-landing-page) :where(.cd-global-nav a,.page-tabs a,.section-tabs a,.workspace-tabs a){
 display:inline-flex!important;align-items:center!important;min-height:34px!important;padding:7px 1px!important;
 background:transparent!important;color:#dedede!important;border:0!important;border-bottom:1px solid transparent!important;
 border-radius:0!important;box-shadow:none!important;font:400 11px Prompt,Arial,sans-serif!important;text-decoration:none!important
}
body:not(.cd-landing-page) :where(.cd-global-nav a:hover,.cd-global-nav a[aria-current=page],.page-tabs a:hover,
.page-tabs a[aria-current=page],.section-tabs a[aria-current=page],.workspace-tabs a[aria-current=page]){
 color:#aeefff!important;border-bottom-color:#aeefff!important;background:transparent!important
}

/* Cards and surfaces: restrained, consistent with the landing page's dark editorial panels. */
body:not(.cd-landing-page) :where(.card,.panel,.form-card,.workspace-card,.cd-card,.premium-ecosystem-card,.product-card,
.feature-panel,.settings-card,.stat-card,.profile,.quick a,.notice-card,.module,.module-card,.content-card,.dashboard-card,
.metric-card,.report-card,.workspace-panel,.section-card,.empty,.empty-state,.notice,.result-card,.discovery-card,
.creator-card,.experience-card,.listing-card,.settings-panel,.table-wrap,.table-container,.login-card,.modal,.modal-content){
 background:#101010!important;color:#f5f5f5!important;border:1px solid #292929!important;
 border-radius:2px!important;box-shadow:none!important
}
body:not(.cd-landing-page) :where(.card:hover,.panel:hover,.workspace-card:hover,.cd-card:hover,.profile:hover,.quick a:hover,
.content-card:hover,.dashboard-card:hover,.result-card:hover,.discovery-card:hover,.experience-card:hover){
 border-color:#555!important;box-shadow:none!important;transform:none!important
}
body:not(.cd-landing-page) :where(.card p,.panel p,.profile .handle,.card small,.muted,.description,.helper-text,.field small,
.hint,.side-note,.empty,.empty-state,.stat-label,.meta,.handle,.cd-empty){color:#a6a6a6!important}
body:not(.cd-landing-page) :where(.cd-status,.status-banner,.notice,.alert,.empty-state,.cd-empty){
 background:#101010!important;color:#a6a6a6!important;border:1px solid #292929!important;border-radius:2px!important;box-shadow:none!important
}

/* Buttons: white primary, charcoal secondary, ice-blue interaction. */
body:not(.cd-landing-page) :where(button,.button,.btn,.primary,.secondary,.cd-btn,.action-button,[role=button],
input[type=submit],input[type=button]){font-family:Prompt,Arial,sans-serif!important;border-radius:2px!important;
 box-shadow:none!important;transition:background-color .18s ease,border-color .18s ease,color .18s ease!important}
body:not(.cd-landing-page) :where(.button,.primary,.cd-btn,.btn.primary,.free-join,button.primary,input[type=submit],input[type=button].primary,.login-submit){
 background:#f1f1f1!important;color:#050505!important;border:1px solid #f1f1f1!important}
body:not(.cd-landing-page) :where(.button:hover,.primary:hover,.cd-btn:hover,.btn.primary:hover,.free-join:hover,button.primary:hover,input[type=submit]:hover,.login-submit:hover){
 background:#aeefff!important;color:#050505!important;border-color:#aeefff!important;transform:none!important}
body:not(.cd-landing-page) :where(.button.alt,.secondary,.btn:not(.primary),.cd-btn.alt,.demo-secondary,.secondary-button,button.secondary,.social-btn){
 background:#151515!important;color:#f5f5f5!important;border:1px solid #383838!important}
body:not(.cd-landing-page) :where(.button.alt:hover,.secondary:hover,.btn:not(.primary):hover,.cd-btn.alt:hover,.demo-secondary:hover,
.secondary-button:hover,button.secondary:hover,.social-btn:hover){background:#101b20!important;color:#aeefff!important;border-color:#aeefff!important}
body:not(.cd-landing-page) :where(button:focus-visible,a:focus-visible,[role=button]:focus-visible){outline:2px solid #aeefff!important;outline-offset:3px!important}

/* Forms, filters, tables, dialogs and footer. */
body:not(.cd-landing-page) :where(input,select,textarea,.cd-field,[contenteditable=true]){
 background:#0b0b0b!important;color:#f5f5f5!important;border:1px solid #353535!important;
 border-radius:2px!important;box-shadow:none!important;font-family:Prompt,Arial,sans-serif!important
}
body:not(.cd-landing-page) :where(input,select,textarea)::placeholder{color:#858585!important;opacity:1}
body:not(.cd-landing-page) :where(input,select,textarea):focus,body:not(.cd-landing-page) :where([contenteditable=true]:focus){
 border-color:#aeefff!important;outline:0!important;box-shadow:0 0 0 3px #aeefff20!important
}
body:not(.cd-landing-page) :where(label){color:#d9dfe2!important}
body:not(.cd-landing-page) :where(input[type=checkbox],input[type=radio]){accent-color:#aeefff!important}
body:not(.cd-landing-page) :where(.tab,.tabs button,.tab-button,.filter,.filter-button,.chip,.tag,.category-chip,[role=tab]){
 background:#101010!important;color:#dedede!important;border:1px solid #353535!important;border-radius:2px!important
}
body:not(.cd-landing-page) :where(.tab.active,.tabs button.active,.tab-button.active,.filter.active,.filter-button.active,.chip.active,[role=tab][aria-selected=true]){
 background:#101b20!important;color:#aeefff!important;border-color:#aeefff!important
}
body:not(.cd-landing-page) :where(table){border-color:#292929!important;color:#e9e9e9!important}
body:not(.cd-landing-page) :where(th){background:#151515!important;color:#f5f5f5!important;border-color:#292929!important}
body:not(.cd-landing-page) :where(td){background:#0b0b0b!important;color:#e9e9e9!important;border-color:#292929!important}
body:not(.cd-landing-page) :where(tr:hover td){background:#101010!important}
body:not(.cd-landing-page) :where(dialog,.dropdown-menu,.popover,.menu-panel,.modal,.modal-content){
 background:#101010!important;color:#f5f5f5!important;border:1px solid #292929!important;box-shadow:0 18px 60px #000a!important
}
body:not(.cd-landing-page) :where(.cd-site-footer,.site-footer,.premium-footer,.connects-global-footer,.footer){
 background:#050505!important;color:#a6a6a6!important;border-color:#292929!important;border-radius:0!important
}
body:not(.cd-landing-page) :where(.cd-site-footer nav a,.site-footer a,.footer a){color:#dedede!important}
body:not(.cd-landing-page) :where(.cd-site-footer nav a:hover,.site-footer a:hover,.footer a:hover){color:#aeefff!important}
@media(max-width:760px){
 body:not(.cd-landing-page) :where(.cd-header-inner,.header-inner,.topbar-inner){width:calc(100% - 36px)!important;min-height:70px!important}
 body:not(.cd-landing-page) :where(.cd-main-nav,.main-nav,.internal-nav,.header-actions){gap:10px!important;flex-wrap:wrap!important}
 body:not(.cd-landing-page) :where(.cd-app){width:calc(100% - 36px)!important;padding:28px 0 60px!important}
 body:not(.cd-landing-page) :where(.container-wide,.wrap,.content,.page-content){max-width:100%;min-width:0}
 body:not(.cd-landing-page) :where(.card,.panel,.form-card,.workspace-card,.cd-card,.profile,.content-card,.dashboard-card,.module-card,.section-card){min-width:0}
 body:not(.cd-landing-page) :where(input,select,textarea,button,.button,.btn){max-width:100%}
 body:not(.cd-landing-page) :where(.cd-global-nav,.page-tabs,.section-tabs,.workspace-tabs){gap:14px!important;overflow-x:auto!important;flex-wrap:nowrap!important}
}
/* Higher-specificity rules for the app.js-rendered shell, whose legacy CSS is injected at runtime. */
body:has(#app):not(.cd-landing-page) .cd-site-header,
body:has(#app):not(.cd-landing-page) .cd-site-footer{background:#050505!important;color:#f5f5f5!important;border-color:#292929!important;border-radius:0!important;box-shadow:none!important}
body:has(#app):not(.cd-landing-page) .cd-header-inner{min-height:82px!important}
body:has(#app):not(.cd-landing-page) .cd-main-nav{gap:clamp(14px,2.2vw,34px)!important}
body:has(#app):not(.cd-landing-page) .cd-main-nav a{min-height:34px!important;padding:7px 0!important;background:transparent!important;color:#dedede!important;border:0!important;border-bottom:1px solid transparent!important;border-radius:0!important;box-shadow:none!important;font:400 11px Prompt,Arial,sans-serif!important;letter-spacing:.045em!important}
body:has(#app):not(.cd-landing-page) .cd-main-nav a:hover,
body:has(#app):not(.cd-landing-page) .cd-main-nav a[aria-current=page]{color:#aeefff!important;border-bottom-color:#aeefff!important;background:transparent!important}
body:has(#app):not(.cd-landing-page) .cd-main-nav .cd-join{min-height:42px!important;padding:0 19px!important;border:1px solid #aeefff!important;border-radius:2px!important;background:transparent!important;color:#f5f5f5!important}
body:has(#app):not(.cd-landing-page) #app .cd-app{width:min(1440px,calc(100% - 64px))!important;max-width:1440px!important;padding:42px 0 88px!important}
body:has(#app):not(.cd-landing-page) #app .cd-workspace-top{padding:0 0 18px!important;margin:0 0 30px!important;border:0!important;border-bottom:1px solid #292929!important;background:transparent!important;border-radius:0!important;box-shadow:none!important}
body:has(#app):not(.cd-landing-page) #app .cd-back,
body:has(#app):not(.cd-landing-page) #app .cd-home-link{border:1px solid #383838!important;border-radius:2px!important;background:transparent!important;color:#f5f5f5!important;box-shadow:none!important}
body:has(#app):not(.cd-landing-page) #app .cd-global-nav{gap:clamp(16px,2vw,28px)!important;border:0!important;border-bottom:1px solid #292929!important;border-radius:0!important;background:transparent!important}
body:has(#app):not(.cd-landing-page) #app .cd-global-nav a{padding:7px 1px!important;border:0!important;border-bottom:1px solid transparent!important;border-radius:0!important;background:transparent!important;color:#dedede!important}
body:has(#app):not(.cd-landing-page) #app .cd-global-nav a:hover,
body:has(#app):not(.cd-landing-page) #app .cd-global-nav a[aria-current=page]{border-bottom-color:#aeefff!important;color:#aeefff!important;background:transparent!important}
body:has(#app):not(.cd-landing-page) #app .cd-status,
body:has(#app):not(.cd-landing-page) #app .cd-empty{border:1px solid #292929!important;border-radius:2px!important;background:#101010!important;color:#a6a6a6!important;box-shadow:none!important}
body:has(#app):not(.cd-landing-page) #app .cd-card{border:1px solid #292929!important;border-radius:2px!important;background:#101010!important;box-shadow:none!important}
body:has(#app):not(.cd-landing-page) #app .cd-btn{border-radius:2px!important;box-shadow:none!important}
@media(max-width:760px){body:has(#app):not(.cd-landing-page) #app .cd-app{width:calc(100% - 36px)!important;padding:28px 0 60px!important}}
@media(prefers-reduced-motion:reduce){body *{scroll-behavior:auto!important;transition:none!important;animation:none!important}}

/* CONNECTS.DAY V1.33 — LANDING-PAGE MASTER OVERRIDE
   Applied in-place to every existing internal page. index.html is intentionally untouched. */
:root{color-scheme:dark!important;--cd-bg:#050505;--cd-panel:#0b0b0b;--cd-surface:#101010;--cd-surface-2:#151515;--cd-line:#292929;--cd-line-strong:#383838;--cd-white:#f5f5f5;--cd-text:#e9e9e9;--cd-muted:#a6a6a6;--cd-subtle:#858585;--cd-ice:#aeefff;--cd-accent:#aeefff;--cd-radius:2px}
html,body{background:#050505!important;color:#f5f5f5!important;font-family:Prompt,Arial,sans-serif!important;-webkit-font-smoothing:antialiased}
body{overflow-x:hidden!important}
body:not(.cd-landing-page) :where(*,::before,::after){box-sizing:border-box}
body:not(.cd-landing-page) :where(h1,h2,h3,h4,h5,h6,strong,b){color:#f5f5f5!important}
body:not(.cd-landing-page) :where(p,li,.muted,.description,.subtext,.lede,.helper-text,.hint,.field small,.meta,.small-copy){color:#a6a6a6}
body:not(.cd-landing-page) a{color:inherit;text-decoration-color:#555}
body:not(.cd-landing-page) a:hover{color:#aeefff!important}
/* Shared global masthead: plain editorial navigation, not rounded menu pills. */
body:not(.cd-landing-page) :where(.cd-site-header,.site-header,.premium-nav,.home-nav,.topbar,.top-bar,header){background:#050505!important;color:#f5f5f5!important;border:0!important;border-bottom:1px solid #292929!important;border-radius:0!important;box-shadow:none!important;backdrop-filter:none!important}
body:not(.cd-landing-page) :where(.cd-header-inner,.header-inner,.topbar-inner){width:min(1440px,calc(100% - 64px))!important;min-height:82px!important;margin:0 auto!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:24px!important}
body:not(.cd-landing-page) :where(.cd-wordmark,.wordmark,.brand,.home-wordmark,.cd-footer-brand){color:#f5f5f5!important;font-family:Prompt,Arial,sans-serif!important;font-weight:600!important;letter-spacing:-.055em!important;text-decoration:none!important}
body:not(.cd-landing-page) :where(.cd-main-nav,.main-nav,.internal-nav,.header-actions){display:flex!important;align-items:center!important;gap:clamp(14px,2.2vw,34px)!important;margin-left:auto!important}
body:not(.cd-landing-page) :where(.cd-main-nav a,.main-nav a,.internal-nav a,.header-actions a,.premium-nav a){display:inline-flex!important;align-items:center!important;justify-content:center!important;min-height:34px!important;padding:7px 0!important;background:transparent!important;color:#dedede!important;border:0!important;border-bottom:1px solid transparent!important;border-radius:0!important;box-shadow:none!important;font:400 11px Prompt,Arial,sans-serif!important;letter-spacing:.045em!important;text-decoration:none!important;white-space:nowrap!important}
body:not(.cd-landing-page) :where(.cd-main-nav a:hover,.main-nav a:hover,.internal-nav a:hover,.header-actions a:hover,.cd-main-nav a[aria-current=page],.main-nav a[aria-current=page]){color:#aeefff!important;border-bottom-color:#aeefff!important;background:transparent!important}
body:not(.cd-landing-page) :where(.cd-main-nav .cd-join,.home-nav .home-join,.header-actions .join,.header-actions .primary){min-height:42px!important;padding:0 19px!important;border:1px solid #aeefff!important;color:#f5f5f5!important;background:transparent!important;border-radius:2px!important}
body:not(.cd-landing-page) :where(.cd-main-nav .cd-join:hover,.home-nav .home-join:hover,.header-actions .join:hover){color:#050505!important;background:#aeefff!important}
body:not(.cd-landing-page) :where(.cd-menu-toggle){background:transparent!important;border:0!important;border-radius:0!important;color:#f5f5f5!important}
/* Page frame and hierarchy: match the landing page's black editorial canvas. */
body:not(.cd-landing-page) :where(main,.wrap,.container,.container-wide,.content,.page-content,.workspace,.dashboard,.shell){color:#f5f5f5}
body:not(.cd-landing-page) :where(.wrap,.container,.container-wide,.content,.page-content){max-width:1440px}
body:not(.cd-landing-page) :where(.cd-app){width:min(1440px,calc(100% - 64px))!important;max-width:1440px!important;margin:0 auto!important;padding:42px 0 88px!important}
body:not(.cd-landing-page) :where(h1,.page-title,.intro h1){font-family:Prompt,Arial,sans-serif!important;font-weight:600!important;letter-spacing:-.065em!important;line-height:.98!important;color:#f5f5f5!important}
body:not(.cd-landing-page) :where(.eyebrow,.kicker,.cd-kicker,.cd-meta,.status,.type,.section-label,.overline,.intro .eyebrow){color:#aeefff!important;letter-spacing:.16em!important;text-transform:uppercase}
body:not(.cd-landing-page) :where(.intro p,.lede,.subtitle,.page-description,.intro .muted,.cd-lead){color:#b7b7b7!important;line-height:1.7!important}
body:not(.cd-landing-page) :where(.section-title,h2.section-title,.cd-section h2){font-weight:500!important;letter-spacing:-.035em!important;color:#f5f5f5!important}
body:not(.cd-landing-page) :where(hr,.divider,.section-divider){border-color:#292929!important}
/* Back row and section navigation are text-led with thin rules, not pill clusters. */
body:not(.cd-landing-page) :where(.cd-workspace-top,.page-toolbar,.page-top,.workspace-top){display:flex!important;align-items:center!important;gap:14px!important;flex-wrap:wrap!important;padding:0 0 18px!important;margin:0 0 30px!important;border:0!important;border-bottom:1px solid #292929!important;background:transparent!important;border-radius:0!important;box-shadow:none!important}
body:not(.cd-landing-page) :where(.cd-back,.cd-home-link,.back-link,.workspace-link){display:inline-flex!important;align-items:center!important;gap:8px!important;min-height:42px!important;padding:9px 15px!important;background:transparent!important;color:#f5f5f5!important;border:1px solid #383838!important;border-radius:2px!important;box-shadow:none!important;text-decoration:none!important}
body:not(.cd-landing-page) :where(.cd-back:hover,.cd-home-link:hover,.back-link:hover,.workspace-link:hover){border-color:#aeefff!important;color:#aeefff!important}
body:not(.cd-landing-page) :where(.cd-workspace-label){color:#858585!important;font-size:9px!important;letter-spacing:.16em!important;text-transform:uppercase!important}
body:not(.cd-landing-page) :where(.cd-global-nav,.page-tabs,.section-tabs,.workspace-tabs){display:flex!important;align-items:center!important;gap:clamp(16px,2vw,28px)!important;flex-wrap:wrap!important;padding:0 0 17px!important;margin:0 0 23px!important;border:0!important;border-bottom:1px solid #292929!important;background:transparent!important;border-radius:0!important;box-shadow:none!important}
body:not(.cd-landing-page) :where(.cd-global-nav a,.page-tabs a,.section-tabs a,.workspace-tabs a){display:inline-flex!important;align-items:center!important;min-height:34px!important;padding:7px 1px!important;background:transparent!important;color:#dedede!important;border:0!important;border-bottom:1px solid transparent!important;border-radius:0!important;box-shadow:none!important;font:400 11px Prompt,Arial,sans-serif!important;text-decoration:none!important}
body:not(.cd-landing-page) :where(.cd-global-nav a:hover,.cd-global-nav a[aria-current=page],.page-tabs a:hover,.page-tabs a[aria-current=page],.section-tabs a[aria-current=page],.workspace-tabs a[aria-current=page]){color:#aeefff!important;border-bottom-color:#aeefff!important;background:transparent!important}
/* Content surfaces: quiet dark panels, thin borders, minimal radius. */
body:not(.cd-landing-page) :where(.card,.panel,.form-card,.workspace-card,.cd-card,.premium-ecosystem-card,.product-card,.feature-panel,.settings-card,.stat-card,.profile,.quick a,.notice-card,.module,.module-card,.content-card,.dashboard-card,.metric-card,.report-card,.workspace-panel,.section-card,.empty,.empty-state,.notice,.result-card,.discovery-card,.creator-card,.experience-card,.listing-card,.settings-panel,.table-wrap,.table-container,.login-card,.modal,.modal-content,.tile-block,.stat,.notice){background:#101010!important;color:#f5f5f5!important;border:1px solid #292929!important;border-radius:2px!important;box-shadow:none!important}
body:not(.cd-landing-page) :where(.card:hover,.panel:hover,.workspace-card:hover,.cd-card:hover,.profile:hover,.quick a:hover,.content-card:hover,.dashboard-card:hover,.result-card:hover,.discovery-card:hover,.experience-card:hover){border-color:#555!important;box-shadow:none!important;transform:none!important}
body:not(.cd-landing-page) :where(.card p,.panel p,.profile .handle,.card small,.muted,.description,.helper-text,.field small,.hint,.side-note,.empty,.empty-state,.stat-label,.meta,.handle,.cd-empty){color:#a6a6a6!important}
body:not(.cd-landing-page) :where(.cd-status,.status-banner,.notice,.alert,.empty-state,.cd-empty){background:#101010!important;color:#a6a6a6!important;border:1px solid #292929!important;border-radius:2px!important;box-shadow:none!important}
/* Controls: white primary action, charcoal secondary action, ice-blue hover. */
body:not(.cd-landing-page) :where(button,.button,.btn,.primary,.secondary,.cd-btn,.action-button,[role=button],input[type=submit],input[type=button]){font-family:Prompt,Arial,sans-serif!important;border-radius:2px!important;box-shadow:none!important;transition:background-color .18s ease,border-color .18s ease,color .18s ease!important}
body:not(.cd-landing-page) :where(.button,.primary,.cd-btn,.btn.primary,.free-join,button.primary,input[type=submit],input[type=button].primary,.login-submit){background:#f1f1f1!important;color:#050505!important;border:1px solid #f1f1f1!important}
body:not(.cd-landing-page) :where(.button:hover,.primary:hover,.cd-btn:hover,.btn.primary:hover,.free-join:hover,button.primary:hover,input[type=submit]:hover,.login-submit:hover){background:#aeefff!important;color:#050505!important;border-color:#aeefff!important;transform:none!important}
body:not(.cd-landing-page) :where(.button.alt,.secondary,.btn:not(.primary),.cd-btn.alt,.demo-secondary,.secondary-button,button.secondary,.social-btn){background:#151515!important;color:#f5f5f5!important;border:1px solid #383838!important}
body:not(.cd-landing-page) :where(.button.alt:hover,.secondary:hover,.btn:not(.primary):hover,.cd-btn.alt:hover,.demo-secondary:hover,.secondary-button:hover,button.secondary:hover,.social-btn:hover){background:#101b20!important;color:#aeefff!important;border-color:#aeefff!important}
body:not(.cd-landing-page) :where(button:focus-visible,a:focus-visible,[role=button]:focus-visible){outline:2px solid #aeefff!important;outline-offset:3px!important}
/* Form fields, filters, data tables and overlays. */
body:not(.cd-landing-page) :where(input,select,textarea,.cd-field,[contenteditable=true]){background:#0b0b0b!important;color:#f5f5f5!important;border:1px solid #353535!important;border-radius:2px!important;box-shadow:none!important;font-family:Prompt,Arial,sans-serif!important}
body:not(.cd-landing-page) :where(input,select,textarea)::placeholder{color:#858585!important;opacity:1}
body:not(.cd-landing-page) :where(input,select,textarea):focus,body:not(.cd-landing-page) :where([contenteditable=true]:focus){border-color:#aeefff!important;outline:0!important;box-shadow:0 0 0 3px #aeefff20!important}
body:not(.cd-landing-page) :where(label){color:#d9dfe2!important}
body:not(.cd-landing-page) :where(input[type=checkbox],input[type=radio]){accent-color:#aeefff!important}
body:not(.cd-landing-page) :where(.tab,.tabs button,.tab-button,.filter,.filter-button,.chip,.tag,.category-chip,[role=tab]){background:#101010!important;color:#dedede!important;border:1px solid #353535!important;border-radius:2px!important}
body:not(.cd-landing-page) :where(.tab.active,.tabs button.active,.tab-button.active,.filter.active,.filter-button.active,.chip.active,[role=tab][aria-selected=true]){background:#101b20!important;color:#aeefff!important;border-color:#aeefff!important}
body:not(.cd-landing-page) table{border-color:#292929!important;color:#e9e9e9!important}
body:not(.cd-landing-page) th{background:#151515!important;color:#f5f5f5!important;border-color:#292929!important}
body:not(.cd-landing-page) td{background:#0b0b0b!important;color:#e9e9e9!important;border-color:#292929!important}
body:not(.cd-landing-page) tr:hover td{background:#101010!important}
body:not(.cd-landing-page) :where(dialog,.dropdown-menu,.popover,.menu-panel,.modal,.modal-content){background:#101010!important;color:#f5f5f5!important;border:1px solid #292929!important;box-shadow:0 18px 60px #000a!important}
body:not(.cd-landing-page) :where(.cd-site-footer,.site-footer,.premium-footer,.connects-global-footer,.footer){background:#050505!important;color:#a6a6a6!important;border-color:#292929!important;border-radius:0!important}
body:not(.cd-landing-page) :where(.cd-site-footer nav a,.site-footer a,.footer a){color:#dedede!important}
body:not(.cd-landing-page) :where(.cd-site-footer nav a:hover,.site-footer a:hover,.footer a:hover){color:#aeefff!important}
@media(max-width:760px){body:not(.cd-landing-page) :where(.cd-header-inner,.header-inner,.topbar-inner){width:calc(100% - 36px)!important;min-height:70px!important}body:not(.cd-landing-page) :where(.cd-main-nav,.main-nav,.internal-nav,.header-actions){gap:10px!important;flex-wrap:wrap!important}body:not(.cd-landing-page) :where(.cd-app){width:calc(100% - 36px)!important;padding:28px 0 60px!important}body:not(.cd-landing-page) :where(.container-wide,.wrap,.content,.page-content){max-width:100%;min-width:0}body:not(.cd-landing-page) :where(.card,.panel,.form-card,.workspace-card,.cd-card,.profile,.content-card,.dashboard-card,.module-card,.section-card){min-width:0}body:not(.cd-landing-page) :where(input,select,textarea,button,.button,.btn){max-width:100%}body:not(.cd-landing-page) :where(.cd-global-nav,.page-tabs,.section-tabs,.workspace-tabs){gap:14px!important;overflow-x:auto!important;flex-wrap:nowrap!important}}
@media(prefers-reduced-motion:reduce){body:not(.cd-landing-page) *{scroll-behavior:auto!important;transition:none!important;animation:none!important}}



/* V1.35 — simplified social layout: one global navigation, one focused content area, one useful context rail. */
body:not(.cd-landing-page) .cd-site-header,body:not(.cd-landing-page) .site-header{position:sticky!important;top:0!important;z-index:1100!important}
body:not(.cd-landing-page) .cd-header-inner,body:not(.cd-landing-page) .header-inner,body:not(.cd-landing-page) header.header{display:grid!important;grid-template-columns:minmax(150px,1fr) auto minmax(120px,1fr)!important;align-items:center!important;width:min(1440px,calc(100% - 56px))!important;min-height:74px!important;margin:0 auto!important;gap:20px!important}
body:not(.cd-landing-page) .cd-wordmark,body:not(.cd-landing-page) .brand{grid-column:1!important;justify-self:start!important}
body:not(.cd-landing-page) .cd-main-nav,body:not(.cd-landing-page) .internal-nav,body:not(.cd-landing-page) .main-nav{grid-column:2!important;justify-self:center!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:clamp(16px,2.1vw,30px)!important;margin:0!important;min-width:0!important}
body:not(.cd-landing-page) .header-actions{grid-column:3!important;justify-self:end!important;margin:0!important}
body:not(.cd-landing-page) .cd-menu-toggle{grid-column:3!important;justify-self:end!important}
body:not(.cd-landing-page) .cd-main-nav a,body:not(.cd-landing-page) .internal-nav a,body:not(.cd-landing-page) .main-nav a{min-height:40px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;padding:7px 2px!important;white-space:nowrap!important}
/* No second copy of the global navigation: left rail and page-local duplicate tabs are removed. */
body:not(.cd-landing-page) .cd-social-layout{width:min(1220px,calc(100% - 56px));margin:0 auto;display:grid;grid-template-columns:minmax(0, min(760px,1fr)) 270px;justify-content:center;gap:30px;align-items:start;padding:30px 0 72px}
body:not(.cd-landing-page) .cd-left-rail{display:none!important}
body:not(.cd-landing-page) .cd-main-column{min-width:0;grid-column:1}
body:not(.cd-landing-page) .cd-right-rail{position:sticky;top:100px;align-self:start;min-width:0;grid-column:2}
body:not(.cd-landing-page) .cd-rail-card{padding:17px;margin:0 0 14px;border:1px solid #292929;background:#101010}
body:not(.cd-landing-page) .cd-rail-card h3{margin:0 0 9px;font-size:13px;font-weight:500;letter-spacing:-.02em;color:#f5f5f5}
body:not(.cd-landing-page) .cd-rail-card p{margin:0;color:#a6a6a6;font-size:11px;line-height:1.65}
body:not(.cd-landing-page) .cd-rail-card a{display:flex;margin-top:12px;color:#aeefff;font-size:11px;text-decoration:none}
body:not(.cd-landing-page) #app .cd-app{width:100%!important;max-width:none!important;margin:0!important;padding:4px 0 50px!important}
body:not(.cd-landing-page) #app .cd-workspace-top{margin:0 0 20px!important;padding:0 0 12px!important}
body:not(.cd-landing-page) #app .cd-workspace-top .cd-back{display:none!important}
body:not(.cd-landing-page) #app .cd-workspace-label{font-size:9px!important}
body:not(.cd-landing-page) #app .cd-app h1{font-size:clamp(32px,3.6vw,48px)!important;line-height:1.04!important;letter-spacing:-.05em!important}
body:not(.cd-landing-page) #app .cd-lead{max-width:650px!important;margin-bottom:22px!important}
body:not(.cd-landing-page) #app .cd-global-nav{display:none!important}
body:not(.cd-landing-page) #app .cd-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:14px!important}
body:not(.cd-landing-page) #app .cd-card{padding:18px!important}
/* Feed: familiar social rhythm with a lightweight composer, readable posts and a genuinely useful trends panel. */
body:not(.cd-landing-page) #app .cd-feed-composer{padding:16px!important;margin:18px 0 22px!important;border:1px solid #292929!important;background:#0d0d0d!important}
body:not(.cd-landing-page) #app .cd-composer-top{display:flex;align-items:center;gap:11px;margin-bottom:12px}
body:not(.cd-landing-page) #app .cd-composer-avatar{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:#101b20;border:1px solid #29414a;color:#aeefff;font-size:15px;flex:0 0 38px}
body:not(.cd-landing-page) #app .cd-composer-trigger{width:100%;text-align:left;border:1px solid #303030;background:#111;color:#a6a6a6;padding:12px 14px;min-height:44px;cursor:text}
body:not(.cd-landing-page) #app .cd-feed-composer textarea{min-height:94px;resize:vertical}
body:not(.cd-landing-page) #app .cd-composer-tools{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin-top:12px}
body:not(.cd-landing-page) #app .cd-composer-tools label{display:inline-flex;align-items:center;gap:7px;color:#bdbdbd;font-size:11px}
body:not(.cd-landing-page) #app .cd-feed-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:22px 0 12px}
body:not(.cd-landing-page) #app .cd-feed-toolbar h2{margin:0;font-size:20px}
body:not(.cd-landing-page) #app .cd-feed-post{padding:18px 0;border-bottom:1px solid #292929}
body:not(.cd-landing-page) #app .cd-feed-post-head{display:flex;align-items:center;gap:10px;margin-bottom:12px}
body:not(.cd-landing-page) #app .cd-feed-post-avatar{width:36px;height:36px;flex:0 0 36px;border-radius:50%;display:grid;place-items:center;background:#151515;border:1px solid #343434;color:#aeefff;font-size:12px}
body:not(.cd-landing-page) #app .cd-feed-post-author{font-size:12px;color:#f5f5f5;font-weight:600}
body:not(.cd-landing-page) #app .cd-feed-post-meta{font-size:10px;color:#858585;margin-top:2px}
body:not(.cd-landing-page) #app .cd-feed-post h3{font-size:17px;margin:0 0 8px;font-weight:600}
body:not(.cd-landing-page) #app .cd-feed-post-body{font-size:13px;line-height:1.75;color:#d0d0d0;white-space:pre-wrap;overflow-wrap:anywhere}
body:not(.cd-landing-page) #app .cd-feed-post-media{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin-top:12px}
body:not(.cd-landing-page) #app .cd-feed-post-media img,body:not(.cd-landing-page) #app .cd-feed-post-media video{width:100%;max-height:360px;object-fit:cover;background:#080808;border:1px solid #292929}
body:not(.cd-landing-page) #app .cd-feed-post-actions{display:flex;gap:16px;align-items:center;margin-top:13px}
body:not(.cd-landing-page) #app .cd-feed-post-actions button{background:transparent;border:0;color:#a6a6a6;padding:5px 0;font-size:11px;cursor:pointer}
body:not(.cd-landing-page) #app .cd-feed-post-actions button:hover{color:#aeefff}
body:not(.cd-landing-page) #app .cd-trend-item{display:block;padding:10px 0;border-top:1px solid #292929;text-decoration:none}
body:not(.cd-landing-page) #app .cd-trend-item strong{display:block;color:#eaeaea;font-size:11px;line-height:1.5}
body:not(.cd-landing-page) #app .cd-trend-item span{display:block;color:#858585;font-size:10px;margin-top:3px}
body:not(.cd-landing-page) main.wrap{width:min(1180px,calc(100% - 56px))!important;max-width:1180px!important;margin:0 auto!important;padding:46px 0 72px!important}
body:not(.cd-landing-page) .intro{align-items:center!important;gap:30px!important;margin-bottom:30px!important}
body:not(.cd-landing-page) .profiles{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:16px!important}
body:not(.cd-landing-page) .profile{min-height:190px!important;padding:22px!important}
body:not(.cd-landing-page) .quick{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:14px!important}
body:not(.cd-landing-page) .quick a{min-height:106px!important;padding:18px!important;display:flex!important;flex-direction:column!important;justify-content:center!important}
@media(max-width:1050px){body:not(.cd-landing-page) .cd-social-layout{grid-template-columns:minmax(0,760px)!important;width:calc(100% - 48px)!important}body:not(.cd-landing-page) .cd-right-rail{position:static;grid-column:1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:12px}body:not(.cd-landing-page) .cd-right-rail .cd-rail-card{margin:0}}
@media(max-width:760px){body:not(.cd-landing-page) .cd-header-inner,body:not(.cd-landing-page) .header-inner,body:not(.cd-landing-page) header.header{display:flex!important;justify-content:space-between!important;gap:10px!important;width:calc(100% - 32px)!important;min-height:66px!important}body:not(.cd-landing-page) .cd-main-nav,body:not(.cd-landing-page) .internal-nav,body:not(.cd-landing-page) .main-nav{display:flex!important;order:3!important;width:100%!important;justify-content:flex-start!important;gap:18px!important;overflow-x:auto!important;scrollbar-width:none!important;padding:0 0 7px!important}body:not(.cd-landing-page) .cd-social-layout{display:block!important;width:calc(100% - 32px)!important;padding:18px 0 48px!important}body:not(.cd-landing-page) .cd-right-rail{display:grid!important;grid-template-columns:1fr!important;margin-top:20px!important}body:not(.cd-landing-page) #app .cd-app{padding:0 0 36px!important}body:not(.cd-landing-page) #app .cd-grid{grid-template-columns:1fr!important}body:not(.cd-landing-page) #app .cd-feed-post-media{grid-template-columns:1fr!important}body:not(.cd-landing-page) main.wrap{width:calc(100% - 32px)!important;padding:32px 0 52px!important}body:not(.cd-landing-page) .profiles,body:not(.cd-landing-page) .quick{grid-template-columns:1fr!important}body:not(.cd-landing-page) .intro{align-items:flex-start!important;flex-direction:column!important}}
@media(prefers-reduced-motion:reduce){body:not(.cd-landing-page) .cd-feed-post-actions button{transition:none!important}}

</style>`;
function shell(title,desc,body=''){
 const group=['global-discovery','global-entertainment'].includes(page)?'DISCOVERY':['creator-studio','network-workspace'].includes(page)?'CREATOR':['commerce-ip-market','listing-manager'].includes(page)?'BUSINESS':'MEMBER';
 const rightLinks=[['/global-discovery','Discover people & content'],['/global-entertainment','Explore entertainment'],['/live-experiences','Find experiences']];
 return `${css}<div class="cd-social-layout">
 <div class="cd-app-topbar"><form id="cd-global-search" role="search"><span aria-hidden="true">⌕</span><input id="cd-global-search-input" type="search" placeholder="Search creators, events, projects or keywords…" aria-label="Search connects.day"><button type="submit" aria-label="Search">Search</button></form><a class="cd-topbar-profile" href="/profile" aria-label="Open profile">◎</a></div>
 <section class="cd-main-column"><main class="cd-app">
 <div class="cd-workspace-top"><span class="cd-workspace-label">CONNECTS.DAY · ${group} SPACE</span></div>
 <div class="cd-kicker">YOUR CONNECTED NETWORK</div><h1>${esc(title)}</h1><p class="cd-lead">${esc(desc)}</p>
 <div id="cd-alert" class="cd-status" role="status" aria-live="polite">Connecting to platform services…</div>${body}</main></section>
 <aside class="cd-right-rail" aria-label="Your connects.day workspace"><section class="cd-rail-card cd-rail-profile"><span class="cd-rail-avatar" aria-hidden="true">◎</span><div><h3>Your connects.day account</h3><p>Manage your member identity and connected profiles.</p></div><a href="/profile">View profile ↗</a></section><section class="cd-rail-card"><h3>Explore the ecosystem</h3><p>Move between the platform's connected workspaces.</p>${rightLinks.map(([href,label])=>`<a href="${href}">${label} ↗</a>`).join('')}<a href="/fan-economy">Fan Space ↗</a><a href="/commerce-ip-market">Commerce & IP Market ↗</a></section><section class="cd-rail-card"><h3>Creator & business tools</h3><a href="/creator-studio">Artist / Creator Studio ↗</a><a href="/publishing">Publishing Studio ↗</a><a href="/performance-reports">Performance & Reports ↗</a><a href="/social-connections">Social Connections ↗</a><a href="/listing-manager">Listing Manager ↗</a></section></aside>
 </div>`;
}
function alertMsg(s){const el=document.querySelector('#cd-alert');if(el)el.textContent=s;}
function cards(items,render){return items?.length?`<div class="cd-grid">${items.map(render).join('')}</div>`:'<div class="cd-empty">No live records are available yet. New content will appear here when members publish it.</div>'}
function card(title,desc,meta='',extra=''){return `<article class="cd-card"><div class="cd-meta">${esc(meta)}</div><h3>${esc(title)}</h3><p>${esc(desc||'')}</p>${extra}</article>`}
function signInPrompt(){return `<section class="cd-section cd-empty">Sign in to access this workspace. <a class="cd-link" href="/login">Go to member login ↗</a></section>`}
if(!root) throw new Error('App mount #app is missing');
window.__CONNECTS_DAY_APP_STARTED = true;
root.innerHTML=shell('Opening your workspace','Connecting your account and loading the right workspace for you.',`<section class="cd-section cd-empty cd-loading-state"><span class="cd-loading-mark" aria-hidden="true">C</span><strong>Preparing your workspace</strong><p>Your pages and records will appear here in a moment.</p></section>`);
document.addEventListener('submit',e=>{if(e.target?.id!=='cd-global-search')return;e.preventDefault();const q=document.querySelector('#cd-global-search-input')?.value.trim()||'';location.href='/global-discovery'+(q?'?q='+encodeURIComponent(q):'');});
let importFailure=null;
const withTimeout=(promise,ms,message)=>new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>reject(new Error(message)),ms);
  Promise.resolve(promise).then(value=>{clearTimeout(timer);resolve(value);},error=>{clearTimeout(timer);reject(error);});
});
const loadWithTimeout=(url,ms=10000)=>withTimeout(import(url),ms,'The secure data client took too long to load.');
try{
  try { ({createClient}=await loadWithTimeout('https://esm.sh/@supabase/supabase-js@2')); }
  catch(firstError) { ({createClient}=await loadWithTimeout('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm')); }
}catch(error){importFailure=error;}
if(importFailure){root.innerHTML=shell('Workspace connection unavailable','The app could not load its secure data client. Your account and saved information have not been changed.',`<section class="cd-section cd-empty"><strong>Unable to load the platform connection.</strong><p>Please refresh the page. If the issue continues, check the network connection or the Supabase client CDN.</p><a class="cd-btn" href="${esc(location.pathname)}">Try again</a></section>`);alertMsg('The Supabase client could not be loaded.');}
else if(!url||!key){root.innerHTML=shell('Service configuration required','The public Supabase project URL and publishable key must be configured before live data can load.',`<section class="cd-section cd-empty">Check the public Supabase configuration. No private key should be placed in this file.</section>`);alertMsg('Supabase is not configured. Check public/config.js.');}
else {
 const db=createClient(url,key);
 const run=async()=>{
  let sessionResult;
  try { sessionResult=await withTimeout(db.auth.getSession(),12000,'Account session check timed out.'); }
  catch(sessionError) {
    if(sessionError?.message==='Account session check timed out.') {
      root.innerHTML=shell('Account connection timed out','The workspace could not confirm your sign-in session. Your data has not been changed.',`<section class="cd-section cd-empty"><strong>We could not confirm your account.</strong><p>Refresh this page to retry your secure session check.</p><a class="cd-btn" href="${esc(location.pathname)}">Retry connection</a></section>`);
      alertMsg('Account session check timed out.');return;
    }
    throw sessionError;
  }
  if(sessionResult.error)throw sessionResult.error;
  const user=sessionResult.data?.session?.user||null;
  if(user){const memberNav=document.querySelector('.cd-main-nav');if(memberNav){memberNav.setAttribute('aria-label','Member workspace navigation');memberNav.innerHTML='<span class="cd-nav-label">WORKSPACE</span><a href="/home" data-nav="home">My Workspace</a><a href="/global-discovery" data-nav="discover">Discover</a><a href="/network-workspace" data-nav="community">Community</a><a href="/creator-studio" data-nav="studio">Studio</a><a href="/live-experiences" data-nav="experiences">Experiences</a><a href="/profile" data-nav="profile">Profile</a><span class="cd-nav-label cd-nav-label-tools">TOOLS</span><a href="/fan-economy" data-nav="fan">Fan Space</a><a href="/commerce-ip-market" data-nav="market">Commerce & IP</a><a href="/publishing" data-nav="publishing">Publishing</a><a href="/performance-reports" data-nav="reports">Analytics</a><a href="/social-connections" data-nav="connections">Connections</a><a href="/listing-manager" data-nav="listings">Listing Manager</a><a href="#member-logout" id="member-logout" data-nav="logout">Log out</a>';const currentPath=location.pathname.replace(/\/$/,'')||'/';memberNav.querySelectorAll('a[data-nav]').forEach(a=>{const href=new URL(a.href,location.origin).pathname.replace(/\/$/,'')||'/';if(a.dataset.nav!=='logout'&&href===currentPath)a.setAttribute('aria-current','page');});const logout=memberNav.querySelector('#member-logout');logout?.addEventListener('click',async e=>{e.preventDefault();await signOutAndRedirect(logout);});}}

  const signOutAndRedirect=async(control)=>{
    if(!control||control.getAttribute('aria-busy')==='true')return;
    control.setAttribute('aria-busy','true');control.setAttribute('aria-disabled','true');
    if('disabled' in control)control.disabled=true;
    try {
      const result=await withTimeout(db.auth.signOut(),12000,'Sign out request timed out.');
      if(result?.error)throw result.error;
      location.replace('/login');
    } catch(error) {
      control.removeAttribute('aria-busy');control.removeAttribute('aria-disabled');
      if('disabled' in control)control.disabled=false;
      alertMsg(error?.message==='Sign out request timed out.'?'Sign out timed out. Check your connection and try again.':'Could not sign out. Please try again.');
    }
  };
  const headerLogout=document.querySelector('#cd-logout');
  if(headerLogout)headerLogout.addEventListener('click',e=>{e.preventDefault();signOutAndRedirect(headerLogout);});
  if(user){
    // Resolve the active public-facing identity from the universal multi-profile layer.
    // Keep the legacy account profile as a safe fallback for projects without migration 0010/0015.
    const [accountProfile,settingsResult,memberProfilesResult]=await Promise.all([
      db.from('profiles').select('display_name,username,role,avatar_url').eq('id',user.id).maybeSingle(),
      db.from('account_settings').select('preferred_profile_id').eq('user_id',user.id).maybeSingle(),
      db.from('member_profiles').select('id,profile_type,display_name,username,avatar_url,status,verification_status').eq('user_id',user.id).eq('status','active').order('created_at',{ascending:true})
    ]);
    const memberProfiles=memberProfilesResult.error?[]:(memberProfilesResult.data||[]);
    const preferredId=settingsResult.data?.preferred_profile_id;
    const activeProfile=memberProfiles.find(p=>p.id===preferredId)||memberProfiles[0]||null;
    const profile=activeProfile||accountProfile.data||{};
    window.CONNECTS_ACTIVE_PROFILE=activeProfile;
    const rail=document.querySelector('.cd-rail-profile');
    if(rail){
      const avatar=rail.querySelector('.cd-rail-avatar');
      const name=profile.display_name||profile.username||user.email||'Member';
      if(avatar){avatar.innerHTML=profile.avatar_url?`<img src="${esc(profile.avatar_url)}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`:esc((name.trim()[0]||'C').toUpperCase());}
      const topAvatar=document.querySelector('.cd-topbar-profile');
      if(topAvatar){topAvatar.innerHTML=profile.avatar_url?`<img src="${esc(profile.avatar_url)}" alt="" style="width:100%;height:100%;object-fit:cover">`:esc((name.trim()[0]||'C').toUpperCase());topAvatar.setAttribute('aria-label',`Open ${name} profile`);}
      const heading=rail.querySelector('h3');if(heading)heading.textContent=name;
      const role=profile.profile_type||profile.role||'Member';
      const detail=rail.querySelector('p');if(detail)detail.textContent=`${role}${profile.username?' · @'+profile.username:''}`;
      if(memberProfiles.length>1){
        const label=document.createElement('label');label.className='cd-active-profile-label';label.textContent='ACTIVE PROFILE';
        const picker=document.createElement('select');picker.className='cd-active-profile-select';picker.setAttribute('aria-label','Switch active member profile');
        picker.innerHTML=memberProfiles.map(p=>`<option value="${esc(p.id)}" ${p.id===(activeProfile?.id||'')?'selected':''}>${esc(p.display_name)} · ${esc(p.profile_type.replace('_',' & '))}</option>`).join('');
        picker.addEventListener('change',async()=>{picker.disabled=true;const {error}=await db.from('account_settings').upsert({user_id:user.id,preferred_profile_id:picker.value,updated_at:new Date().toISOString()},{onConflict:'user_id'});if(error){alertMsg('Could not switch the active profile. Please try again.');picker.disabled=false;return;}location.reload();});
        rail.append(label,picker);
      }
    }
  }
  const title=titles[page]||['Workspace','Your connects.day workspace.'];
  if(page==='global-discovery'||page==='global-entertainment'){
   root.innerHTML=shell(title[0],title[1],`<div class="cd-bar"><input id="cd-q" class="cd-field cd-search" placeholder="Search titles, people, categories…" aria-label="Search"><select id="cd-kind" class="cd-field" style="width:auto"><option value="all">All discovery</option><option value="post">Network posts</option><option value="listing">Marketplace</option><option value="event">Events</option><option value="opportunity">Opportunities</option></select><button id="cd-refresh" class="cd-btn alt">Refresh</button></div><section id="cd-results" aria-live="polite"></section>`);
   const load=async()=>{alertMsg('Loading published records from Supabase…');const [posts,listings,events,opps]=await Promise.all([
    db.from('hub_posts').select('id,title,body,post_type,created_at,owner_id').eq('status','published').eq('visibility','public').order('created_at',{ascending:false}).limit(50),
    db.from('marketplace_listings').select('id,title,description,category,currency,price_minor,created_at').eq('status','published').order('created_at',{ascending:false}).limit(30),
    db.from('events').select('id,title,description,venue,starts_at,country_code').eq('status','published').order('starts_at',{ascending:true}).limit(30),
    db.from('talent_opportunities').select('id,title,description,opportunity_type,country_code,location_text,created_at').eq('opportunity_status','open').order('created_at',{ascending:false}).limit(30)
   ]);
   const errors=[posts,listings,events,opps].filter(x=>x.error);if(errors.length){alertMsg('Some discovery sources are unavailable. Check that the matching Supabase migrations and public read policies are deployed.');}
   const rows=[...(posts.data||[]).map(x=>({...x,_kind:'post',_meta:`NETWORK · ${x.post_type}`})),...(listings.data||[]).map(x=>({...x,_kind:'listing',_meta:`MARKETPLACE · ${x.category}`,_body:x.description,_price:money(x.price_minor,x.currency)})),...(events.data||[]).map(x=>({...x,_kind:'event',_meta:'EVENT',_body:x.description,_extra:x.venue||''})),...(opps.data||[]).map(x=>({...x,_kind:'opportunity',_meta:`OPPORTUNITY · ${x.opportunity_type}`,_body:x.description,_extra:x.location_text||x.country_code||''}))];
   window.__cdDiscovery=rows;draw();alertMsg(`${rows.length} live public record(s) loaded from the connects.day database.`);
   };
   const draw=()=>{const q=document.querySelector('#cd-q').value.toLowerCase(),kind=document.querySelector('#cd-kind').value;const rows=(window.__cdDiscovery||[]).filter(x=>(kind==='all'||x._kind===kind)&&`${x.title} ${x.body||x._body||''} ${x._meta} ${x._extra||''}`.toLowerCase().includes(q));document.querySelector('#cd-results').innerHTML=cards(rows,x=>card(x.title,x.body||x._body||'',x._meta,`<p>${esc(x._price||x._extra||'')}</p>`));};
   document.querySelector('#cd-q').value=new URLSearchParams(location.search).get('q')||'';document.querySelector('#cd-q').addEventListener('input',draw);document.querySelector('#cd-kind').addEventListener('change',draw);document.querySelector('#cd-refresh').addEventListener('click',load);await load();return;
  }
  if(!user && !['live-experiences','commerce-ip-market'].includes(page)){root.innerHTML=shell(title[0],title[1],signInPrompt());alertMsg('Sign in is required for this member workspace.');return;}
  if(page==='profile'){
   root.innerHTML=shell('Your Profile','Manage the active member identity connected to this account.',`<section class="cd-section"><form id="cd-profile-form" class="cd-form"><div class="wide" style="display:flex;align-items:center;gap:18px;flex-wrap:wrap"><img id="cd-avatar-preview" alt="Profile photo" src="" style="width:104px;height:104px;object-fit:cover;border-radius:50%;background:#171717;border:1px solid #444"><div><strong>Profile photo</strong><p class="cd-lead" style="margin:6px 0 0">Upload a square image for your active member identity.</p><input id="cd-avatar-file" type="file" accept="image/*" class="cd-field" style="margin-top:10px"></div></div><label>Display name<input id="cd-display-name" class="cd-field" maxlength="100"></label><label>Username<input id="cd-username" class="cd-field" maxlength="30"></label><label>Date of birth (private)<input id="cd-birthday" class="cd-field" type="date"></label><label class="wide">Bio<textarea id="cd-bio" class="cd-field" rows="4" maxlength="500"></textarea></label><div class="wide"><button class="cd-btn">Save profile</button></div></form></section>`);
   const [baseResult,memberResult,settingsResult]=await Promise.all([
    db.from('profiles').select('display_name,username,bio,avatar_url').eq('id',user.id).maybeSingle(),
    db.from('member_profiles').select('id,profile_type,display_name,username,bio,avatar_url').eq('user_id',user.id).eq('status','active').order('created_at',{ascending:true}),
    db.from('account_settings').select('date_of_birth,preferred_profile_id').eq('user_id',user.id).maybeSingle()
   ]);
   const members=memberResult.error?[]:(memberResult.data||[]);const active=members.find(x=>x.id===settingsResult.data?.preferred_profile_id)||members[0]||null;const p=active||baseResult.data||{};
   document.querySelector('#cd-display-name').value=p.display_name||'';document.querySelector('#cd-username').value=p.username||'';document.querySelector('#cd-bio').value=p.bio||'';
   document.querySelector('#cd-birthday').value=settingsResult.data?.date_of_birth||user.user_metadata?.date_of_birth||'';
   document.querySelector('#cd-avatar-preview').src=p.avatar_url||'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#171717"/><circle cx="50" cy="38" r="18" fill="#ddd"/><path d="M15 100c2-24 15-36 35-36s33 12 35 36" fill="#ddd"/></svg>');
   if(active){const label=document.createElement('p');label.className='cd-status';label.textContent=`Editing active ${active.profile_type.replace('_',' & ')} profile. Switch profiles from the account panel.`;document.querySelector('#cd-profile-form').prepend(label);}
   document.querySelector('#cd-avatar-file').onchange=e=>{const f=e.target.files?.[0];if(f)document.querySelector('#cd-avatar-preview').src=URL.createObjectURL(f);};
   document.querySelector('#cd-profile-form').onsubmit=async e=>{e.preventDefault();const b=e.submitter;b.disabled=true;let avatar_url=p.avatar_url||null;const f=document.querySelector('#cd-avatar-file').files?.[0];if(f){if(f.size>8*1024*1024){alertMsg('Profile photo must be 8 MB or smaller.');b.disabled=false;return;}const ext=(f.name.split('.').pop()||'jpg').toLowerCase().replace(/[^a-z0-9]/g,'')||'jpg';const path=`${user.id}/avatar-${Date.now()}.${ext}`;const up=await db.storage.from('connects-media').upload(path,f,{upsert:true,contentType:f.type||'image/jpeg'});if(up.error){alertMsg('Photo upload failed. Apply migration 0013 and check Storage policies.');b.disabled=false;return;}avatar_url=db.storage.from('connects-media').getPublicUrl(path).data.publicUrl;}
    const changes={display_name:document.querySelector('#cd-display-name').value.trim(),username:document.querySelector('#cd-username').value.trim()||null,bio:document.querySelector('#cd-bio').value.trim(),avatar_url,updated_at:new Date().toISOString()};
    const saved=active?await db.from('member_profiles').update(changes).eq('id',active.id).eq('user_id',user.id):await db.from('profiles').update(changes).eq('id',user.id);
    if(!saved.error){const dob=document.querySelector('#cd-birthday').value||null;const {error:dobErr}=await db.from('account_settings').upsert({user_id:user.id,date_of_birth:dob,updated_at:new Date().toISOString()},{onConflict:'user_id'});if(dobErr){alertMsg(`Profile saved, but birthday could not be saved: ${dobErr.message}`);b.disabled=false;return;}}
    b.disabled=false;if(saved.error){alertMsg(`Profile save failed: ${saved.error.message}`);return;}alertMsg('Active profile updated successfully.');
   };alertMsg(`Profile connected for ${user.email}.`);return;
  }
  if(page==='fan-economy'){
   root.innerHTML=shell(title[0],title[1],`<section class="cd-section"><h2>Find people to follow</h2><div class="cd-bar"><input id="cd-q" class="cd-field cd-search" placeholder="Search public member profiles"><button id="cd-search" class="cd-btn">Search</button></div><div id="cd-people"></div></section><section class="cd-section"><h2>Your following</h2><div id="cd-following"></div></section>`);
   const loadFollowing=async()=>{const {data,error}=await db.from('follows').select('followed_id,created_at').eq('follower_id',user.id).order('created_at',{ascending:false});if(error){alertMsg('Could not load following list. Confirm migration 0001 and its RLS policies.');return;}const ids=(data||[]).map(x=>x.followed_id);if(!ids.length){document.querySelector('#cd-following').innerHTML='<div class="cd-empty">You are not following anyone yet.</div>';return;}const {data:profiles}=await db.from('profiles').select('id,display_name,username,role,bio').in('id',ids);document.querySelector('#cd-following').innerHTML=cards(profiles||[],p=>card(p.display_name||p.username||'Member',p.bio,`${p.role} · @${p.username||'member'}`,`<div class="cd-actions"><button class="cd-btn alt" data-unfollow="${p.id}">Unfollow</button></div>`));document.querySelectorAll('[data-unfollow]').forEach(b=>b.onclick=async()=>{const {error}=await db.from('follows').delete().eq('follower_id',user.id).eq('followed_id',b.dataset.unfollow);if(error)alertMsg('Could not unfollow this member.');else loadFollowing();});};
   document.querySelector('#cd-search').onclick=async()=>{const q=document.querySelector('#cd-q').value.trim();if(q.length<2){alertMsg('Enter at least two characters to search.');return;}const {data,error}=await db.from('profiles').select('id,display_name,username,role,bio').or(`display_name.ilike.%${q}%,username.ilike.%${q}%`).limit(20);if(error){alertMsg('Profile search is unavailable.');return;}document.querySelector('#cd-people').innerHTML=cards((data||[]).filter(p=>p.id!==user.id),p=>card(p.display_name||p.username||'Member',p.bio,`${p.role} · @${p.username||'member'}`,`<div class="cd-actions"><button class="cd-btn" data-follow="${p.id}">Follow</button></div>`));document.querySelectorAll('[data-follow]').forEach(b=>b.onclick=async()=>{b.disabled=true;const {error}=await db.from('follows').insert({follower_id:user.id,followed_id:b.dataset.follow});alertMsg(error?(error.code==='23505'?'Already following this member.':'Could not follow this member.'):'Follow saved.');loadFollowing();});};
   await loadFollowing();alertMsg(`Signed in as ${user.email}. Your follow list is connected to your account.`);return;
  }
  if(page==='network-workspace'){
   root.innerHTML=shell('Community Feed','What the connects.day community is sharing right now.',`
    <section class="cd-feed-composer" aria-label="Create a post">
     <div class="cd-composer-top"><div class="cd-composer-avatar" aria-hidden="true">✦</div><div style="min-width:0;flex:1"><div style="font-size:12px;color:#f5f5f5;font-weight:600">Share something with the community</div><div style="font-size:10px;color:#858585;margin-top:3px">Updates, projects, music, events and collaborations</div></div></div>
     <form id="cd-post-form">
      <label class="wide" style="display:block"><span class="sr-only">What's happening?</span><textarea id="cd-body" class="cd-field" rows="4" maxlength="3000" required placeholder="What's happening in your world?"></textarea></label>
      <details style="margin-top:10px"><summary style="font-size:11px;color:#aeefff;cursor:pointer">Add details · title · media · post type</summary>
       <div class="cd-form" style="margin:12px 0 0"><label class="wide">Title (optional)<input id="cd-title" class="cd-field" maxlength="120" placeholder="Add a title for your update"></label><label>Post type<select id="cd-type" class="cd-field"><option value="content">Update</option><option value="project">Project</option><option value="collaboration">Collaboration</option><option value="event">Event</option><option value="product">Product</option><option value="booking">Booking</option></select></label><label>Who can see this?<select id="cd-visibility" class="cd-field"><option value="public">Everyone · Public</option><option value="private">Only me</option></select></label>
        <label class="wide">Photos or videos<input id="cd-post-files" class="cd-field" type="file" accept="image/*,video/*" multiple><small>Up to 50 MB per file.</small></label>
        <label class="wide">Link to another post (optional)<input id="cd-post-link" class="cd-field" type="url" placeholder="Paste an Instagram, TikTok, YouTube or other link"></label></div>
      </details>
      <div class="cd-composer-tools"><label><span aria-hidden="true">＋</span><span>Media and post options above</span></label><span style="flex:1"></span><button class="cd-btn" id="cd-publish-btn">Publish post</button></div>
     </form>
    </section>
    <div class="cd-feed-toolbar"><h2>Latest from the community</h2><button id="cd-feed-refresh" class="cd-btn alt" type="button">Refresh</button></div>
    <div id="cd-feed-filters" class="cd-actions" style="margin:0 0 10px"><button class="cd-btn alt" data-feed-filter="all" type="button">Latest</button><button class="cd-btn alt" data-feed-filter="content" type="button">Updates</button><button class="cd-btn alt" data-feed-filter="event" type="button">Events</button><button class="cd-btn alt" data-feed-filter="project" type="button">Projects</button><button class="cd-btn alt" data-feed-filter="product" type="button">Products</button><button class="cd-btn alt" data-feed-filter="collaboration" type="button">Collabs</button></div>
    <section id="cd-feed-posts" aria-live="polite"><div class="cd-empty">Loading community posts…</div></section>`);
   let feedRows=[],activeFilter='all';
   const dateLabel=v=>{const d=new Date(v);const delta=Math.max(0,Date.now()-d.getTime());if(delta<60000)return 'Just now';if(delta<3600000)return `${Math.floor(delta/60000)}m ago`;if(delta<86400000)return `${Math.floor(delta/3600000)}h ago`;return d.toLocaleDateString(undefined,{month:'short',day:'numeric'});};
   const mediaMarkup=urls=>(urls||[]).map(u=>/\.(mp4|webm|mov)(\?|$)/i.test(u)?`<video src="${esc(u)}" controls playsinline></video>`:`<img src="${esc(u)}" alt="Post media" loading="lazy">`).join('');
   const renderFeed=()=>{const rows=feedRows.filter(x=>activeFilter==='all'||x.post_type===activeFilter);const host=document.querySelector('#cd-feed-posts');host.innerHTML=rows.length?rows.map(x=>{const profile=x._memberProfile||x._profile||{};const name=profile.display_name||profile.username||'connects.day member';const initials=(name.trim()[0]||'C').toUpperCase();const media=x.metadata?.media_urls||[];return `<article class="cd-feed-post" id="post-${x.id}"><div class="cd-feed-post-head"><div class="cd-feed-post-avatar">${profile.avatar_url?`<img src="${esc(profile.avatar_url)}" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`:esc(initials)}</div><div style="min-width:0;flex:1"><div class="cd-feed-post-author">${esc(name)}</div><div class="cd-feed-post-meta">${esc(x.post_type.toUpperCase())} · ${dateLabel(x.created_at)} · ${x.owner_id===user.id?(x.visibility==='private'?'Only you':'Your post'):'Public post'}</div></div></div>${x.title&&!x.body.trim().startsWith(x.title)?`<h3>${esc(x.title)}</h3>`:''}<div class="cd-feed-post-body">${esc(x.body)}</div>${media.length?`<div class="cd-feed-post-media">${mediaMarkup(media)}</div>`:''}${x.metadata?.external_url?`<p><a class="cd-link" href="${esc(x.metadata.external_url)}" target="_blank" rel="noopener noreferrer">View shared link ↗</a></p>`:''}<div class="cd-feed-post-actions">${x.visibility!=='private'?`<button type="button" data-like="${x.id}" aria-label="Like this post">♡ <span>${Number(x._likes||0)}</span> Like</button><button type="button" data-copy="${x.id}">↗ Copy link</button>`:''}${x.owner_id===user.id?`<button type="button" data-delete="${x.id}">Delete</button>`:''}</div></article>`;}).join(''):'<div class="cd-empty">No posts in this view yet. Be the first to share something with the community.</div>';};
   const loadTrends=async(ids)=>{const rail=document.querySelector('.cd-right-rail');if(!rail)return;let trends=[];if(ids.length){const {data}=await db.from('hub_post_engagement_summary').select('post_id,likes_7d,views_7d,shares_7d').in('post_id',ids);const scores=new Map((data||[]).map(x=>[x.post_id,Number(x.likes_7d||0)+Number(x.views_7d||0)+Number(x.shares_7d||0)]));trends=[...feedRows].sort((a,b)=>(scores.get(b.id)||0)-(scores.get(a.id)||0)).filter(x=>(scores.get(x.id)||0)>0).slice(0,5);}if(!trends.length)trends=[...feedRows].filter(x=>x.visibility==='public').slice(0,5);const oldTrend=rail.querySelector('#cd-trending-card');oldTrend?.remove();const trendTitle=trends.length?'Trending this week':'Fresh in the community';const trendCard=`<div class="cd-rail-card" id="cd-trending-card"><h3>${trendTitle}</h3><p>${trends.length?'Posts getting attention across the community.':'Recent posts from members you can explore.'}</p>${trends.length?trends.map((x,i)=>`<a class="cd-trend-item" href="#post-${x.id}"><strong>${i+1}. ${esc(x.title)}</strong><span>${esc(x.post_type)} · ${dateLabel(x.created_at)}</span></a>`).join(''):'<p style="margin-top:10px">Trends will appear as the community starts sharing.</p>'}</div>`;rail.insertAdjacentHTML('afterbegin',trendCard);};
   const load=async()=>{alertMsg('Loading public community posts…');document.querySelector('#cd-feed-posts').innerHTML='<div class="cd-empty">Loading posts…</div>';const {data,error}=await db.from('hub_posts').select('id,owner_id,post_type,title,body,visibility,status,metadata,created_at').eq('status','published').or(`visibility.eq.public,owner_id.eq.${user.id}`).order('created_at',{ascending:false}).limit(60);if(error){alertMsg('Could not load the community feed. Check migration 0003 and public post read policies.');document.querySelector('#cd-feed-posts').innerHTML='<div class="cd-empty">The feed is temporarily unavailable. Please try again later.</div>';return;}feedRows=data||[];const ids=[...new Set(feedRows.map(x=>x.owner_id))];if(ids.length){const {data:profiles}=await db.from('profiles').select('id,display_name,username,avatar_url').in('id',ids);const map=new Map((profiles||[]).map(x=>[x.id,x]));feedRows=feedRows.map(x=>({...x,_profile:map.get(x.owner_id)}));}const memberIds=[...new Set(feedRows.map(x=>x.metadata?.member_profile_id).filter(Boolean))];if(memberIds.length){const {data:members}=await db.from('member_profiles').select('id,display_name,username,avatar_url,profile_type').in('id',memberIds);const memberMap=new Map((members||[]).map(x=>[x.id,x]));feedRows=feedRows.map(x=>({...x,_memberProfile:memberMap.get(x.metadata?.member_profile_id)}));}if(feedRows.length){const {data:likes}=await db.from('hub_post_engagement_summary').select('post_id,likes').in('post_id',feedRows.map(x=>x.id));const likeMap=new Map((likes||[]).map(x=>[x.post_id,Number(x.likes||0)]));feedRows=feedRows.map(x=>({...x,_likes:likeMap.get(x.id)||0}));}renderFeed();await loadTrends(feedRows.map(x=>x.id));alertMsg(`${feedRows.length} community post(s) loaded.`);};
   document.querySelector('#cd-post-form').onsubmit=async e=>{e.preventDefault();const b=document.querySelector('#cd-publish-btn');b.disabled=true;const files=[...(document.querySelector('#cd-post-files')?.files||[])];if(files.some(f=>f.size>50*1024*1024)){alertMsg('Each photo or video must be 50 MB or smaller.');b.disabled=false;return;}const media_urls=[];for(const f of files){const ext=(f.name.split('.').pop()||'bin').toLowerCase().replace(/[^a-z0-9]/g,'')||'bin';const path=`${user.id}/posts/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;const up=await db.storage.from('connects-media').upload(path,f,{contentType:f.type||'application/octet-stream'});if(up.error){alertMsg('Media upload failed. Check migration 0013 and Storage policies.');b.disabled=false;return;}media_urls.push(db.storage.from('connects-media').getPublicUrl(path).data.publicUrl);}const external=document.querySelector('#cd-post-link').value.trim();const bodyText=document.querySelector('#cd-body').value.trim();const enteredTitle=document.querySelector('#cd-title').value.trim();const derivedTitle=enteredTitle||(bodyText.split(/\r?\n/)[0].trim().slice(0,120)||'Community update');const payload={owner_id:user.id,post_type:document.querySelector('#cd-type').value,visibility:document.querySelector('#cd-visibility').value,title:derivedTitle,body:bodyText,status:'published',metadata:{media_urls,external_url:external||null,member_profile_id:window.CONNECTS_ACTIVE_PROFILE?.id||null}};const {error}=await db.from('hub_posts').insert(payload);b.disabled=false;if(error){alertMsg(`Could not publish: ${error.message}`);return;}e.target.reset();alertMsg('Your post is live.');await load();};
   document.querySelector('#cd-feed-refresh').onclick=load;document.querySelectorAll('[data-feed-filter]').forEach(b=>b.onclick=()=>{activeFilter=b.dataset.feedFilter;document.querySelectorAll('[data-feed-filter]').forEach(x=>x.classList.toggle('active',x===b));renderFeed();});
   document.querySelector('#cd-feed-posts').addEventListener('click',async e=>{const like=e.target.closest('[data-like]'),copy=e.target.closest('[data-copy]'),del=e.target.closest('[data-delete]');if(like){like.disabled=true;const {error}=await db.from('hub_post_engagements').insert({post_id:like.dataset.like,user_id:user.id,action:'like'});if(error&&error.code!=='23505')alertMsg('Could not record your like.');await load();}if(copy){const link=`${location.origin}/network-workspace?post=${encodeURIComponent(copy.dataset.copy)}#post-${encodeURIComponent(copy.dataset.copy)}`;try{await navigator.clipboard.writeText(link);alertMsg('Post link copied.');}catch{alertMsg(link);}}if(del){const id=del.dataset.delete;if(!confirm('Delete this post?'))return;const {error}=await db.from('hub_posts').delete().eq('id',id).eq('owner_id',user.id);alertMsg(error?'Could not delete post.':'Post deleted.');await load();}});
   await load();const target=new URLSearchParams(location.search).get('post');if(target){setTimeout(()=>document.getElementById(`post-${target}`)?.scrollIntoView({behavior:'smooth',block:'center'}),250);}return;
  }
  if(page==='creator-studio'){
   root.innerHTML=shell(title[0],title[1],`<section class="cd-section"><h2>Artist identity</h2><form id="artist-profile" class="cd-form"><label class="wide">Professional headline<input id="artist-headline" class="cd-field" maxlength="160" placeholder="Artist · Vocalist · Performer"></label><label class="wide">Biography<textarea id="artist-bio" class="cd-field" rows="4" maxlength="3000"></textarea></label><label>Country code<input id="artist-country" class="cd-field" value="TH" maxlength="2"></label><label>Visibility<select id="artist-visibility" class="cd-field"><option value="private">Private</option><option value="public">Public</option></select></label><label class="wide">Professions<input id="artist-professions" class="cd-field" placeholder="Singer, Songwriter, Actor"></label><label class="wide">Skills<input id="artist-skills" class="cd-field" placeholder="Vocals, Dance, Composition"></label><div class="wide"><button class="cd-btn">Save artist profile</button><button class="cd-btn alt" id="artist-publish" type="button">Publish profile</button></div></form><div id="artist-state" class="cd-empty">Loading artist profile…</div></section><section class="cd-section"><h2>Music releases</h2><form id="artist-release" class="cd-form"><label>Release title<input id="release-title" class="cd-field" required maxlength="160"></label><label>Type<select id="release-type" class="cd-field"><option value="single">Single</option><option value="ep">EP</option><option value="album">Album</option><option value="mix">Mix</option><option value="live_set">Live set</option><option value="soundtrack">Soundtrack</option></select></label><label>Release date<input id="release-date" class="cd-field" type="date"></label><label>Artwork URL<input id="release-art" class="cd-field" type="url"></label><div class="wide"><button class="cd-btn">Add release</button></div></form><div id="artist-releases"></div></section><section class="cd-section"><h2>Portfolio & showreel</h2><form id="artist-portfolio" class="cd-form"><label>Title<input id="portfolio-title" class="cd-field" required maxlength="160"></label><label>Type<select id="portfolio-type" class="cd-field"><option value="external_link">External link</option><option value="video">Video</option><option value="audio">Audio</option><option value="showreel">Showreel</option><option value="press_kit">Press kit</option><option value="image">Image</option><option value="other">Other</option></select></label><label class="wide">URL<input id="portfolio-url" class="cd-field" type="url"></label><label class="wide">Description<textarea id="portfolio-desc" class="cd-field" rows="2"></textarea></label><div class="wide"><button class="cd-btn">Add portfolio item</button></div></form><div id="artist-portfolio-list"></div></section><section class="cd-section"><h2>Professional credits</h2><form id="artist-credit" class="cd-form"><label>Project<input id="credit-title" class="cd-field" required maxlength="180"></label><label>Type<select id="credit-type" class="cd-field"><option value="music">Music</option><option value="film">Film</option><option value="series">Series</option><option value="television">Television</option><option value="live_event">Live event</option><option value="advertising">Advertising</option><option value="theatre">Theatre</option><option value="digital">Digital</option><option value="other">Other</option></select></label><label>Credited role<input id="credit-role" class="cd-field" required maxlength="120"></label><label>Organization<input id="credit-org" class="cd-field" maxlength="160"></label><label>Year<input id="credit-year" class="cd-field" type="number" min="1900" max="2200"></label><div class="wide"><button class="cd-btn">Add credit</button></div></form><div id="artist-credits"></div></section><section class="cd-section"><h2>Open opportunities</h2><div id="artist-opportunities"></div><h2>Your applications</h2><div id="artist-applications"></div></section>`);
   let artist=null;const csv=id=>document.querySelector(id).value.split(',').map(v=>v.trim()).filter(Boolean);const render=(id,rows,fn)=>document.querySelector(id).innerHTML=cards(rows||[],fn);
   const loadArtist=async()=>{const {data,error}=await db.from('talent_profiles').select('*').eq('user_id',user.id).maybeSingle();if(error){alertMsg('Artist profile unavailable. Check migration 0006 and talent profile permissions.');return;}artist=data||null;if(artist){document.querySelector('#artist-headline').value=artist.headline||'';document.querySelector('#artist-bio').value=artist.professional_bio||'';document.querySelector('#artist-country').value=(artist.country_code||'TH').trim();document.querySelector('#artist-visibility').value=artist.profile_visibility||'private';document.querySelector('#artist-professions').value=(artist.professions||[]).join(', ');document.querySelector('#artist-skills').value=(artist.skills||[]).join(', ');}document.querySelector('#artist-state').textContent=artist?`Profile: ${artist.profile_status} · ${artist.profile_visibility}`:'No artist profile yet. Create your professional identity to begin.';await loadArtistData();};
   const loadArtistData=async()=>{if(!artist){['#artist-releases','#artist-portfolio-list','#artist-credits','#artist-applications','#artist-opportunities'].forEach(id=>document.querySelector(id).innerHTML='<div class="cd-empty">Create your artist profile first.</div>');return;}const [r,p,c,a,o]=await Promise.all([db.from('music_releases').select('id,title,release_type,release_date').eq('talent_profile_id',artist.id).order('release_date',{ascending:false}),db.from('talent_portfolio_items').select('id,title,item_type,description,external_url,media_url').eq('talent_profile_id',artist.id).order('sort_order'),db.from('entertainment_credits').select('id,project_title,project_type,credited_role,organization_name,release_year').eq('talent_profile_id',artist.id).order('release_year',{ascending:false}),db.from('talent_opportunity_applications').select('id,opportunity_id,application_status,created_at').eq('applicant_id',user.id).order('created_at',{ascending:false}),db.from('talent_opportunities').select('id,title,opportunity_type,description,country_code,location_text,compensation_type').eq('opportunity_status','open').order('created_at',{ascending:false}).limit(30)]);render('#artist-releases',r.data,x=>card(x.title,`${x.release_type} · ${x.release_date||'Date TBA'}`,'MUSIC RELEASE',`<button class="cd-btn alt" data-rdel="${x.id}">Delete</button>`));render('#artist-portfolio-list',p.data,x=>card(x.title,x.description,`PORTFOLIO · ${x.item_type}`,`${x.external_url||x.media_url?`<a class="cd-link" href="${esc(x.external_url||x.media_url)}" target="_blank" rel="noopener">Open ↗</a>`:''}<button class="cd-btn alt" data-pdel="${x.id}">Delete</button>`));render('#artist-credits',c.data,x=>card(x.project_title,`${x.credited_role} · ${x.organization_name||''}`,`CREDIT · ${x.project_type} · ${x.release_year||''}`,`<button class="cd-btn alt" data-cdel="${x.id}">Delete</button>`));render('#artist-opportunities',o.data,x=>card(x.title,x.description,`${x.opportunity_type} · ${x.country_code||'GLOBAL'}`,`${esc(x.location_text||'')} · ${esc(x.compensation_type)}<button class="cd-btn" data-apply="${x.id}">Apply</button>`));let names={};if(a.data?.length){const {data}=await db.from('talent_opportunities').select('id,title').in('id',a.data.map(x=>x.opportunity_id));(data||[]).forEach(x=>names[x.id]=x.title);}render('#artist-applications',a.data,x=>card(names[x.opportunity_id]||'Opportunity',new Date(x.created_at).toLocaleDateString(),`APPLICATION · ${x.application_status}`));document.querySelectorAll('[data-rdel]').forEach(b=>b.onclick=async()=>{const {error}=await db.from('music_releases').delete().eq('id',b.dataset.rdel);alertMsg(error?'Delete failed.':'Release deleted.');loadArtistData();});document.querySelectorAll('[data-pdel]').forEach(b=>b.onclick=async()=>{const {error}=await db.from('talent_portfolio_items').delete().eq('id',b.dataset.pdel);alertMsg(error?'Delete failed.':'Portfolio item deleted.');loadArtistData();});document.querySelectorAll('[data-cdel]').forEach(b=>b.onclick=async()=>{const {error}=await db.from('entertainment_credits').delete().eq('id',b.dataset.cdel);alertMsg(error?'Delete failed.':'Credit deleted.');loadArtistData();});document.querySelectorAll('[data-apply]').forEach(b=>b.onclick=async()=>{b.disabled=true;const {error}=await db.from('talent_opportunity_applications').insert({opportunity_id:b.dataset.apply,applicant_id:user.id,talent_profile_id:artist.id});alertMsg(error?(error.code==='23505'?'Already applied.':`Application failed: ${error.message}`):'Application submitted.');loadArtistData();});};
   document.querySelector('#artist-profile').onsubmit=async e=>{e.preventDefault();const b=e.submitter;b.disabled=true;const {data,error}=await db.from('talent_profiles').upsert({user_id:user.id,headline:document.querySelector('#artist-headline').value.trim(),professional_bio:document.querySelector('#artist-bio').value.trim(),country_code:document.querySelector('#artist-country').value.trim().toUpperCase().slice(0,2),profile_visibility:document.querySelector('#artist-visibility').value,professions:csv('#artist-professions'),skills:csv('#artist-skills'),profile_status:'draft'},{onConflict:'user_id'}).select().single();b.disabled=false;if(error){alertMsg(`Profile save failed: ${error.message}`);return;}artist=data;alertMsg('Artist profile saved as draft.');loadArtist();};document.querySelector('#artist-publish').onclick=async()=>{if(!artist){alertMsg('Save your profile first.');return;}const {error}=await db.from('talent_profiles').update({profile_status:'published',profile_visibility:'public'}).eq('id',artist.id);if(error){alertMsg(`Publish failed: ${error.message}`);return;}alertMsg('Artist profile published.');loadArtist();};
   document.querySelector('#artist-release').onsubmit=async e=>{e.preventDefault();if(!artist){alertMsg('Create your artist profile first.');return;}const {error}=await db.from('music_releases').insert({talent_profile_id:artist.id,title:document.querySelector('#release-title').value.trim(),release_type:document.querySelector('#release-type').value,release_date:document.querySelector('#release-date').value||null,artwork_url:document.querySelector('#release-art').value.trim()||null,is_public:true});if(error){alertMsg(`Release save failed: ${error.message}`);return;}e.target.reset();alertMsg('Release added.');loadArtistData();};document.querySelector('#artist-portfolio').onsubmit=async e=>{e.preventDefault();if(!artist){alertMsg('Create your artist profile first.');return;}const {error}=await db.from('talent_portfolio_items').insert({talent_profile_id:artist.id,title:document.querySelector('#portfolio-title').value.trim(),item_type:document.querySelector('#portfolio-type').value,external_url:document.querySelector('#portfolio-url').value.trim()||null,description:document.querySelector('#portfolio-desc').value.trim(),is_public:true});if(error){alertMsg(`Portfolio save failed: ${error.message}`);return;}e.target.reset();alertMsg('Portfolio item added.');loadArtistData();};document.querySelector('#artist-credit').onsubmit=async e=>{e.preventDefault();if(!artist){alertMsg('Create your artist profile first.');return;}const y=document.querySelector('#credit-year').value;const {error}=await db.from('entertainment_credits').insert({talent_profile_id:artist.id,project_title:document.querySelector('#credit-title').value.trim(),project_type:document.querySelector('#credit-type').value,credited_role:document.querySelector('#credit-role').value.trim(),organization_name:document.querySelector('#credit-org').value.trim()||null,release_year:y?Number(y):null,is_public:true});if(error){alertMsg(`Credit save failed: ${error.message}`);return;}e.target.reset();alertMsg('Professional credit added.');loadArtistData();};await loadArtist();alertMsg('Artist Studio connected to dedicated artist profile, release, portfolio, credit and opportunity records.');return;
  }
  if(page==='home'){
   root.innerHTML=shell('Your connected world','One account for your people, creative work, communities and opportunities.',`
    <section class="cd-home-welcome">
     <div><span class="cd-home-eyebrow">CONNECTS.DAY · MEMBER HOME</span><h2>Your world,<br><em>all connected.</em></h2><p>Pick up where you left off, discover new connections and keep your work moving across the ecosystem.</p></div>
     <a class="cd-home-welcome-link" href="/profile">Manage your profile <span>↗</span></a>
    </section>
    <section class="cd-home-spaces" aria-label="Your connected spaces">
     <a href="/global-discovery"><span>⌕</span><small>Discover</small></a>
     <a href="/network-workspace"><span>◉</span><small>Community</small></a>
     <a href="/creator-studio"><span>◈</span><small>Studio</small></a>
     <a href="/live-experiences"><span>▣</span><small>Experiences</small></a>
     <a href="/fan-economy"><span>♡</span><small>Fan Space</small></a>
    </section>
    <section class="cd-home-composer">
     <div class="cd-home-composer-avatar">C</div><div><strong>Share an update with your network</strong><p>Post a project, creative work, event or collaboration.</p></div>
     <a href="/network-workspace">Start a post <span>＋</span></a>
    </section>
    <section class="cd-home-feature-grid">
     <a class="cd-home-feature cd-feature-discover" href="/global-discovery"><span class="cd-home-feature-index">01 / DISCOVER</span><strong>Find your next connection.</strong><small>People · projects · opportunities</small><b>↗</b></a>
     <a class="cd-home-feature cd-feature-studio" href="/creator-studio"><span class="cd-home-feature-index">02 / CREATE</span><strong>Build your creative presence.</strong><small>Profile · portfolio · releases</small><b>↗</b></a>
     <a class="cd-home-feature cd-feature-experience" href="/live-experiences"><span class="cd-home-feature-index">03 / EXPERIENCE</span><strong>See what’s happening.</strong><small>Events · culture · community</small><b>↗</b></a>
    </section>
    <section class="cd-home-section"><div class="cd-home-section-head"><div><span class="cd-home-eyebrow">YOUR ACTIVITY</span><h2>Workspace overview</h2></div><a href="/member-workspace">Open workspace ↗</a></div><div class="cd-home-metrics"><article><span class="metric-symbol">◫</span><strong id="cd-home-project-count">—</strong><small>Workspace records</small></article><article><span class="metric-symbol">◉</span><strong id="cd-home-active-count">—</strong><small>Active items</small></article><article><span class="metric-symbol">◷</span><strong id="cd-home-recent-count">—</strong><small>Added this month</small></article></div></section>
    <section class="cd-home-section"><div class="cd-home-section-head"><div><span class="cd-home-eyebrow">RECENT WORK</span><h2>Your projects & records</h2></div><a href="/member-workspace">View all ↗</a></div><div id="cd-records" class="cd-home-records"><div class="cd-home-loading">Loading your workspace…</div></div></section>
    <section class="cd-home-section cd-home-community"><div class="cd-home-section-head"><div><span class="cd-home-eyebrow">FROM THE NETWORK</span><h2>Community Feed</h2></div><a href="/network-workspace">Open community ↗</a></div><div id="cd-home-feed" class="cd-home-records"><div class="cd-home-loading">Loading public community posts…</div></div></section>
    <section class="cd-home-section cd-home-events"><div class="cd-home-section-head"><div><span class="cd-home-eyebrow">WHAT’S HAPPENING</span><h2>Upcoming Experiences</h2></div><a href="/live-experiences">Explore all ↗</a></div><div id="cd-home-events" class="cd-home-records"><div class="cd-home-loading">Loading published events…</div></div></section>
    <section class="cd-home-create"><div><span class="cd-home-eyebrow">KEEP THINGS MOVING</span><h2>Start something new.</h2><p>Create a project, campaign, opportunity or event and keep your work organised.</p></div><a href="/member-workspace">Create a record <span>＋</span></a></section>`);
   const load=async()=>{
    const {data,error}=await db.from('workspace_records').select('id,record_type,title,description,status,created_at').eq('owner_id',user.id).order('created_at',{ascending:false}).limit(100);
    const rows=data||[];const active=rows.filter(x=>x.status==='active').length;const month=rows.filter(x=>{const d=new Date(x.created_at);const n=new Date();return d.getFullYear()===n.getFullYear()&&d.getMonth()===n.getMonth()}).length;
    document.querySelector('#cd-home-project-count').textContent=error?'—':rows.length;document.querySelector('#cd-home-active-count').textContent=error?'—':active;document.querySelector('#cd-home-recent-count').textContent=error?'—':month;
    document.querySelector('#cd-records').innerHTML=error?'<div class="cd-home-empty">Workspace records are temporarily unavailable. Other areas of your dashboard can still load.</div>':rows.length?rows.slice(0,4).map(x=>`<article class="cd-home-record"><span class="record-mark">${esc((x.record_type||'item').slice(0,1).toUpperCase())}</span><div class="record-copy"><strong>${esc(x.title)}</strong><small>${esc(x.record_type)} · ${esc(x.status)} · ${new Date(x.created_at).toLocaleDateString()}</small>${x.description?`<p>${esc(x.description)}</p>`:''}</div><span class="record-status ${x.status==='active'?'is-active':''}">${esc(x.status)}</span></article>`).join(''):'<div class="cd-home-empty">No projects yet. Your new workspace records will appear here when you create them.</div>';
    const [feedResult,eventResult]=await Promise.all([
      db.from('hub_posts').select('id,title,body,post_type,metadata,created_at,owner_id').eq('status','published').eq('visibility','public').order('created_at',{ascending:false}).limit(3),
      db.from('events').select('id,title,description,venue,starts_at,country_code').eq('status','published').gte('starts_at',new Date().toISOString()).order('starts_at',{ascending:true}).limit(3)
    ]);
    const feed=document.querySelector('#cd-home-feed');
    if(feed){const posts=feedResult.data||[];const ownerIds=[...new Set(posts.map(x=>x.owner_id).filter(Boolean))];const [baseAuthors,memberAuthors]=await Promise.all([ownerIds.length?db.from('profiles').select('id,display_name,username').in('id',ownerIds):Promise.resolve({data:[]}),posts.some(x=>x.metadata?.member_profile_id)?db.from('member_profiles').select('id,display_name,username').in('id',posts.map(x=>x.metadata?.member_profile_id).filter(Boolean)):Promise.resolve({data:[]})]);const baseMap=new Map((baseAuthors.data||[]).map(x=>[x.id,x]));const memberMap=new Map((memberAuthors.data||[]).map(x=>[x.id,x]));feed.innerHTML=feedResult.error?'<div class="cd-home-empty">Community Feed is temporarily unavailable. Open Community to retry.</div>':posts.length?posts.map(x=>{const media=x.metadata?.media_urls||[];const cover=media[0]||'';const author=memberMap.get(x.metadata?.member_profile_id)||baseMap.get(x.owner_id)||{};const authorName=author.display_name||author.username||'Community member';return `<article class="cd-home-record cd-home-feed-record">${cover?`<a class="cd-home-feed-cover" href="/network-workspace"><img src="${esc(cover)}" alt="Community post media" loading="lazy"></a>`:`<span class="record-mark">${esc((x.post_type||'post').slice(0,1).toUpperCase())}</span>`}<div class="record-copy"><strong>${esc(x.title)}</strong><small>${esc(authorName)} · ${esc(x.post_type)} · ${new Date(x.created_at).toLocaleDateString()}</small><p>${esc(x.body||'')}</p></div><a class="cd-record-open" href="/network-workspace">Open ↗</a></article>`;}).join(''):'<div class="cd-home-empty">No public community posts have been published yet.</div>';}
    const events=document.querySelector('#cd-home-events');
    if(events)events.innerHTML=eventResult.error?'<div class="cd-home-empty">Published experiences are temporarily unavailable.</div>':(eventResult.data||[]).length?eventResult.data.map(x=>`<article class="cd-home-record cd-home-event-record"><span class="cd-event-date">${x.starts_at?new Date(x.starts_at).toLocaleDateString(undefined,{day:'2-digit',month:'short'}):'TBA'}</span><div class="record-copy"><strong>${esc(x.title)}</strong><small>${x.starts_at?new Date(x.starts_at).toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'}):'Date to be announced'} · ${esc(x.country_code||'')}</small><p>${esc(x.venue||x.description||'')}</p></div><a class="cd-record-open" href="/live-experiences">Details ↗</a></article>`).join(''):'<div class="cd-home-empty">No upcoming published experiences yet.</div>';
    alertMsg(error?`Connected as ${user.email}. Some workspace records are unavailable.`:`Workspace connected for ${user.email}.`);
   };await load();return;
  }
  if(page==='listing-manager'){
   root.innerHTML=shell(title[0],title[1],`<form id="cd-listing" class="cd-form"><label>Category<input id="cd-category" class="cd-field" required maxlength="80"></label><label>Currency<input id="cd-currency" class="cd-field" value="USD" maxlength="3" required></label><label class="wide">Listing title<input id="cd-title" class="cd-field" required maxlength="120"></label><label class="wide">Description<textarea id="cd-desc" class="cd-field" rows="3"></textarea></label><label>Price (major currency units)<input id="cd-price" class="cd-field" type="number" min="0" step="0.01"></label><div><button class="cd-btn">Submit listing for review</button></div></form><section class="cd-section"><h2>Your listings</h2><div id="cd-listings"></div></section>`);
   const load=async()=>{const {data,error}=await db.from('marketplace_listings').select('id,title,description,category,status,currency,price_minor').eq('owner_id',user.id).order('created_at',{ascending:false});if(error){alertMsg('Could not load listings.');return;}document.querySelector('#cd-listings').innerHTML=cards(data||[],x=>card(x.title,x.description,`${x.category} · ${x.status}`,`<p>${money(x.price_minor,x.currency)}</p>`));};
   document.querySelector('#cd-listing').onsubmit=async e=>{e.preventDefault();const b=e.submitter;b.disabled=true;const val=document.querySelector('#cd-price').value;const {error}=await db.from('marketplace_listings').insert({owner_id:user.id,title:document.querySelector('#cd-title').value.trim(),description:document.querySelector('#cd-desc').value.trim(),category:document.querySelector('#cd-category').value.trim(),currency:document.querySelector('#cd-currency').value.trim().toUpperCase(),price_minor:val===''?null:Math.round(Number(val)*100),status:'pending_review'});b.disabled=false;if(error){alertMsg(`Could not submit listing: ${error.message}`);return;}e.target.reset();alertMsg('Listing submitted for review. It is not public until approved.');load();};await load();alertMsg('Listing Manager connected.');return;
  }
  if(page==='live-experiences'){
   root.innerHTML=shell(title[0],title[1],`<section class="cd-section"><h2>Published events</h2><div id="cd-events"></div></section>`);const {data,error}=await db.from('events').select('id,title,description,venue,country_code,starts_at').eq('status','published').order('starts_at',{ascending:true}).limit(60);if(error)alertMsg('Events are unavailable. Confirm public event policies.');else{document.querySelector('#cd-events').innerHTML=cards(data||[],x=>card(x.title,x.description,`${x.country_code||'GLOBAL'} · ${x.starts_at?new Date(x.starts_at).toLocaleString():'Date to be announced'}`,x.venue||''));alertMsg(`${data?.length||0} published event(s) loaded.`);}return;
  }
  if(page==='commerce-ip-market'){
   root.innerHTML=shell(title[0],title[1],`<div class="cd-bar"><input id="cd-q" class="cd-field cd-search" placeholder="Search published listings"><button id="cd-search" class="cd-btn">Search</button></div><div id="cd-market"></div>`);const {data,error}=await db.from('marketplace_listings').select('id,title,description,category,currency,price_minor,created_at').eq('status','published').order('created_at',{ascending:false}).limit(100);if(error){alertMsg('Marketplace is unavailable.');return;}const draw=()=>{const q=document.querySelector('#cd-q').value.toLowerCase();const rows=(data||[]).filter(x=>`${x.title} ${x.description||''} ${x.category}`.toLowerCase().includes(q));document.querySelector('#cd-market').innerHTML=cards(rows,x=>card(x.title,x.description,`MARKETPLACE · ${x.category}`,money(x.price_minor,x.currency)));};document.querySelector('#cd-search').onclick=draw;document.querySelector('#cd-q').oninput=draw;draw();alertMsg(`${data?.length||0} published listing(s) loaded.`);return;
  }
  if(page==='platform-control'){
   root.innerHTML=shell(title[0],title[1],`<section class="cd-section"><h2>Authorised platform access</h2><div id="cd-admin" class="cd-empty">Verifying platform developer access…</div></section>`);const {data,error}=await db.rpc('is_platform_developer');if(error||!data){document.querySelector('#cd-admin').textContent='This account does not have verified platform developer access, or the access-check function is unavailable.';return;}document.querySelector('#cd-admin').innerHTML=`<p>Platform developer access verified for <strong>${esc(user.email)}</strong>.</p><p>Use the operational modules below. Administrative actions are only enabled where the database grants the required permission.</p><div class="cd-actions"><a class="cd-link" href="/developer-console">Owner Console ↗</a><a class="cd-link" href="/performance-reports">Performance Reports ↗</a><a class="cd-link" href="/publishing">Publishing Studio ↗</a></div>`;alertMsg('Platform access verified by Supabase.');return;
  }
  root.innerHTML=shell(title[0],title[1],`<div class="cd-empty">This module has no dedicated live workflow in this build yet. Its page shell is not presented as a completed service. Use the Network Hub, Creator Studio, Listing Manager and Live Experiences modules for the currently implemented workflows.</div>`);alertMsg('Module status: workflow not yet implemented.');
 };
 run().catch(err=>{root.innerHTML=shell('Workspace temporarily unavailable','This page could not finish loading its data. Your account and saved records have not been changed.',`<section class="cd-section cd-empty"><strong>We could not load this workspace.</strong><p>${esc(err?.message||'Unexpected platform error.')}</p><a class="cd-btn" href="${esc(location.pathname)}">Try again</a></section>`);alertMsg('Workspace loading failed. Use Try again to reload this page.');});
}

