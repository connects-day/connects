/* CONNECTS.DAY V1.40 startup failsafe. This is a visible recovery shell, not fake live data. */
(()=>{
 const root=document.querySelector('#app');if(!root)return;
 const routes={
  home:['Your connected world','Your member home for people, creative work, communities and opportunities.','Your workspace overview is waiting for the secure account module.'],
  'global-discovery':['Global Discovery','Explore people, projects, opportunities and published content.','Search and discovery services are not connected yet.'],
  'network-workspace':['Community Feed','Share updates, creative work, events and collaborations.','The live community feed is waiting for the secure account module.'],
  'creator-studio':['Creator Studio','Manage your professional identity, portfolio, releases and opportunities.','Your creator workspace is waiting for the secure account module.'],
  'live-experiences':['Live Experiences','Discover events and entertainment experiences.','Published experience records will appear when the live data connection is available.'],
  profile:['Your Profile','Manage your member identity and connected profiles.','Your profile editor is waiting for the secure account module.'],
  'fan-economy':['Fan Space','Keep your follows and community connections together.','Your fan tools are waiting for the secure account module.'],
  'commerce-ip-market':['Commerce & IP Market','Explore products, services and intellectual property listings.','Published marketplace records will appear when the live data connection is available.'],
  'listing-manager':['Listing Manager','Create and manage your business listings.','Your listing workspace is waiting for the secure account module.'],
  'platform-control':['Platform Control','Authorised platform operations.','Platform access is checked by the secure account module.']
 };
 const key=location.pathname.replace(/\/+$/,'').split('/').pop()||'home';
 const info=routes[key]||['Workspace','Your connects.day workspace.','This workspace is waiting for the secure account module.'];
 const nav=[['/home','My Workspace'],['/global-discovery','Discover'],['/network-workspace','Community'],['/creator-studio','Studio'],['/live-experiences','Experiences'],['/profile','Profile'],['/fan-economy','Fan Space'],['/commerce-ip-market','Commerce & IP'],['/publishing','Publishing'],['/performance-reports','Analytics'],['/social-connections','Connections'],['/listing-manager','Listing Manager']];
 const link=(href,label)=>`<a href="${href}">${label} ↗</a>`;
 const recovery=()=>{
  if(root.querySelector('.cd-social-layout')&&!root.querySelector('.cd-loading-state'))return;
  root.innerHTML=`<div class="cd-social-layout cd-failsafe-layout"><div class="cd-app-topbar"><form role="search" action="/global-discovery"><span>⌕</span><input name="q" type="search" placeholder="Search creators, events, projects or keywords"><button type="submit">Search</button></form><a class="cd-topbar-profile" href="/profile">◎</a></div><section class="cd-main-column"><main class="cd-app"><div class="cd-workspace-top"><span class="cd-workspace-label">CONNECTS.DAY · WORKSPACE</span></div><span class="cd-kicker">YOUR CONNECTED NETWORK</span><h1>${info[0]}</h1><p class="cd-lead">${info[1]}</p><section class="cd-failsafe-card"><strong>Workspace is opening</strong><p>${info[2]}</p><p class="cd-failsafe-note">Your account data has not been changed. Refresh to retry the secure application connection.</p><a class="cd-btn" href="${location.pathname}">Retry connection</a></section><section class="cd-failsafe-links"><h2>Go to another workspace</h2><div>${nav.map(([href,label])=>link(href,label)).join('')}</div></section></main></section><aside class="cd-right-rail"><section class="cd-rail-card"><h3>CONNECTS.DAY</h3><p>One connected account across the entertainment and business ecosystem.</p>${nav.slice(0,6).map(([href,label])=>link(href,label)).join('')}</section></aside></div>`;
 };
 document.addEventListener('DOMContentLoaded',()=>{
   setTimeout(()=>{if(!window.__CONNECTS_DAY_APP_STARTED||!root.querySelector('.cd-social-layout'))recovery();},3500);
   setTimeout(()=>{if(root.querySelector('.cd-loading-state'))recovery();},12000);
 },{once:true});
})();
