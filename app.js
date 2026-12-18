/* CONNECTS.DAY shared page renderer — V1.18 */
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
const data = pageMap[file];
const app = document.getElementById("app");
if (app && data) {
 const links = [
  ["Global Entertainment","/global-entertainment.html"],
  ["Fan Economy","/fan-economy.html"],
  ["Creator Studio","/creator-studio.html"],
  ["Live Experiences","/live-experiences.html"],
  ["Commerce & IP","/commerce-ip-market.html"],
  ["Global Discovery","/global-discovery.html"]
 ];
 app.innerHTML = `<main class="cd-page-wrap"><section class="cd-page-hero"><p class="cd-eyebrow">CONNECTS.DAY / ${data[0].toUpperCase()}</p><h1>${data[0]}</h1><p class="cd-page-lede">${data[1]}</p><p class="cd-page-copy">${data[2]}</p><a class="cd-page-cta" href="/global-entertainment.html#discover">Explore the ecosystem <span aria-hidden="true">↗</span></a></section><section class="cd-page-links" aria-label="Explore connects.day"><div class="cd-section-heading"><p class="cd-eyebrow">THE ECOSYSTEM</p><h2>One platform. Connected possibilities.</h2></div>${links.map(([label,url])=>`<a class="cd-link-card" href="${url}"><span>${label}</span><span aria-hidden="true">↗</span></a>`).join("")}</section></main>`;
}
