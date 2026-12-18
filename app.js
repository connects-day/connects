/* CONNECTS.DAY shared application layer — V1.19 */
const pageMap = {
 "fan-economy.html": ["Fan Economy","A place for fans to discover, follow and participate in the culture they care about.","Discover communities, follow creative work and take part in shared moments."],
 "creator-studio.html": ["Creator Studio","A workspace for creators to present their work and build meaningful connections.","Shape your profile, showcase your work and connect with partners and communities."],
 "commerce-ip-market.html": ["Commerce & IP Market","A marketplace layer for creative intellectual property, collaborations and opportunities.","Explore listings and connect with the people behind creative projects."],
 "global-discovery.html": ["Global Discovery","Explore talent, communities, projects and opportunities across the connects.day ecosystem.","Find the people, ideas and experiences worth connecting with."],
 "live-experiences.html": ["Live Experiences","Discover events and experiences that bring creative communities together.","Explore live moments, events and opportunities to participate."],
 "listing-manager.html": ["Listing Manager","Manage the opportunities and listings you publish across the ecosystem.","Create and maintain a clear home for your projects and opportunities."],
 "member-workspace.html": ["Member Workspace","Your central space for participation, profile details and saved activity.","A connected workspace for your next steps across connects.day."],
 "network-workspace.html": ["Network Workspace","A shared space for building and managing professional connections.","Keep your network, collaborations and opportunities moving forward."],
 "platform-control.html": ["Platform Control","Platform administration and operational tools.","Access to platform operations depends on your account permissions."],
 "privacy-center.html": ["Privacy Center","Understand and manage how your information is handled.","Review the privacy information and controls available across the platform."],
 "terms-of-use.html": ["Terms of Use","The terms that govern use of connects.day.","Please review the terms before using the platform."],
 "home.html": ["Global Connection Platform","A global ecosystem connecting business, creativity, media, culture and communities.","Discover the ecosystem and find the right way to participate."]
};
const file = location.pathname.split("/").filter(Boolean).pop() || "home.html";
const app = document.getElementById("app");
const cfg = window.CONNECTCS_CONFIG || {};
const supabaseUrl = cfg.SUPABASE_URL;
const supabaseKey = cfg.SUPABASE_PUBLISHABLE_KEY || cfg.SUPABASE_ANON_KEY;
const configured = !!(window.supabase && supabaseUrl && supabaseKey && !String(supabaseUrl).includes("YOUR_") && !String(supabaseKey).includes("YOUR_"));
const client = configured ? window.supabase.createClient(supabaseUrl,supabaseKey) : null;
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

async function syncAccountNavigation(){
 if(!client) return;
 const {data:{session}} = await client.auth.getSession();
 document.querySelectorAll(".cd-main-nav .cd-join").forEach(link=>{
   if(session){link.href="/member-workspace.html";link.innerHTML='My workspace <span aria-hidden="true">↗</span>';}
   else{link.href="/login.html";link.innerHTML='Join connects.day <span aria-hidden="true">↗</span>';}
 });
}
syncAccountNavigation();

if(app && file==="member-workspace.html"){
 (async()=>{
  app.innerHTML='<main class="cd-workspace"><div class="cd-loading">Loading your workspace…</div></main>';
  if(!client){app.innerHTML='<main class="cd-workspace"><section class="cd-workspace-panel"><p class="cd-eyebrow">ACCOUNT SETUP</p><h1>Connect your account</h1><p>To use your member workspace, add the Supabase project URL and publishable key in <code>config.js</code>.</p><a class="cd-workspace-button" href="/login.html">Go to sign in</a></section></main>';return;}
  const {data:{session}}=await client.auth.getSession();
  if(!session){location.replace("/login.html?next=%2Fmember-workspace.html");return;}
  const uid=session.user.id;
  let profile=null,records=[];
  const profileResult=await client.from("profiles").select("display_name,username,role,country_code,avatar_url,bio,created_at").eq("id",uid).maybeSingle();
  if(!profileResult.error) profile=profileResult.data;
  const recordsResult=await client.from("workspace_records").select("id,record_type,title,description,status,created_at").eq("owner_id",uid).order("created_at",{ascending:false}).limit(20);
  if(!recordsResult.error) records=recordsResult.data||[];
  const name=profile?.display_name||session.user.user_metadata?.display_name||session.user.email?.split("@")[0]||"Member";
  app.innerHTML=`<main class="cd-workspace">
   <header class="cd-workspace-heading"><div><p class="cd-eyebrow">CONNECTS.DAY / ACCOUNT</p><h1>Member workspace</h1><p class="cd-workspace-sub">Your account, activity and next steps in one place.</p></div><button class="cd-workspace-logout" id="cd-signout" type="button">Sign out</button></header>
   <div class="cd-workspace-grid">
    <section class="cd-workspace-panel cd-account-panel"><p class="cd-eyebrow">YOUR ACCOUNT</p><div class="cd-account-name">${esc(name)}</div><p class="cd-account-email">${esc(session.user.email||"")}</p><div class="cd-account-meta"><span>Role</span><strong>${esc(profile?.role||"fan")}</strong></div><div class="cd-account-meta"><span>Username</span><strong>${esc(profile?.username||"Not set")}</strong></div><div class="cd-account-meta"><span>Country</span><strong>${esc(profile?.country_code||"Not set")}</strong></div><a class="cd-workspace-textlink" href="/global-discovery.html">Explore the ecosystem ↗</a></section>
    <section class="cd-workspace-panel"><div class="cd-panel-heading"><div><p class="cd-eyebrow">YOUR WORKSPACE</p><h2>Activity & records</h2></div><span class="cd-count">${records.length} / 20 shown</span></div>
     <form id="cd-record-form" class="cd-record-form"><label for="cd-record-title">Create a workspace record</label><div class="cd-record-controls"><input id="cd-record-title" maxlength="100" required placeholder="e.g. New collaboration project"><select id="cd-record-type"><option value="project">Project</option><option value="campaign">Campaign</option><option value="opportunity">Opportunity</option><option value="collection">Collection</option><option value="release">Release</option><option value="event">Event</option><option value="operation">Operation</option><option value="item">Item</option></select><button type="submit">Add</button></div><p class="cd-form-status" id="cd-record-status" role="status"></p></form>
     <div class="cd-record-list">${records.length?records.map(r=>`<article class="cd-record"><div><strong>${esc(r.title)}</strong><span>${esc(r.record_type)} · ${esc(r.status)}</span></div><time>${new Date(r.created_at).toLocaleDateString()}</time></article>`).join(""):'<p class="cd-empty">No workspace records yet. Create your first project, campaign or opportunity above.</p>'}</div>
    </section>
   </div>
   ${profileResult.error?`<p class="cd-data-note">Profile details are not available yet: ${esc(profileResult.error.message)}</p>`:""}
   ${recordsResult.error?`<p class="cd-data-note">Workspace records could not be loaded: ${esc(recordsResult.error.message)}</p>`:""}
  </main>`;
  document.getElementById("cd-signout").addEventListener("click",async()=>{await client.auth.signOut();location.href="/login.html";});
  document.getElementById("cd-record-form").addEventListener("submit",async e=>{
   e.preventDefault();const status=document.getElementById("cd-record-status");const title=document.getElementById("cd-record-title").value.trim();const record_type=document.getElementById("cd-record-type").value;
   if(!title)return;status.textContent="Saving…";
   const {error}=await client.from("workspace_records").insert({owner_id:uid,record_type,title,status:"active"});
   if(error){status.textContent=error.message;return;}location.reload();
  });
 })();
}else if(app && pageMap[file]){
 const data=pageMap[file];
 const links=[["Global Entertainment","/global-entertainment.html"],["Fan Economy","/fan-economy.html"],["Creator Studio","/creator-studio.html"],["Live Experiences","/live-experiences.html"],["Commerce & IP","/commerce-ip-market.html"],["Global Discovery","/global-discovery.html"]];
 app.innerHTML=`<main class="cd-page-wrap"><section class="cd-page-hero"><p class="cd-eyebrow">CONNECTS.DAY / ${esc(data[0].toUpperCase())}</p><h1>${esc(data[0])}</h1><p class="cd-page-lede">${esc(data[1])}</p><p class="cd-page-copy">${esc(data[2])}</p><a class="cd-page-cta" href="/global-entertainment.html#discover">Explore the ecosystem <span aria-hidden="true">↗</span></a></section><section class="cd-page-links" aria-label="Explore connects.day"><div class="cd-section-heading"><p class="cd-eyebrow">THE ECOSYSTEM</p><h2>One platform. Connected possibilities.</h2></div>${links.map(([label,url])=>`<a class="cd-link-card" href="${url}"><span>${label}</span><span aria-hidden="true">↗</span></a>`).join("")}</section></main>`;
}
