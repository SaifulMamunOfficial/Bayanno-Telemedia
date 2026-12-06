const $ = (s) => document.querySelector(s);
const L = (o) => o.en;

const ICONS = {
  tv: '<path d="M3 6h18v12H3zM8 21h8M12 18v3"/>',
  ad: '<path d="M3 11v2a1 1 0 001 1h3l6 4V6L7 10H4a1 1 0 00-1 1zM17 9a4 4 0 010 6"/>',
  doc: '<path d="M4 4h12l4 4v12H4zM8 12h8M8 16h8"/>',
  film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4"/>'
};
const svg = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[k] || ICONS.tv}</svg>`;

// stats
$("#stats").innerHTML = STATS.map(s => `<div class="stat"><b data-to="${s.value}" data-suf="${s.suffix}">0</b><span>${L(s)}</span></div>`).join("");

// services
$("#services-grid").innerHTML = SERVICES.map(s => `<div class="card rv"><div class="ico">${svg(s.icon)}</div><h3>${L(s)}</h3><p>${L({bn:s.dbn,en:s.den})}</p></div>`).join("");

// signature
$("#sig-grid").innerHTML = SIGNATURE.map((s, i) => `<div class="sig ${s.cls} rv"><div class="big">0${i+1}</div><span class="tag">${L(s.tag)}</span><h3>${L(s.name)}</h3><p>${L(s.desc)}</p><div class="seasons">${s.seasons.map(x => `<a href="${PL + x.list}" target="_blank" rel="noopener"><b>${x.label}</b><small>${x.count}</small></a>`).join("")}</div></div>`).join("");

// portfolio
$("#filters").innerHTML = Object.entries(TYPES).map(([k, v], i) => `<button data-f="${k}" class="${i===0?'on':''}">${L(v)}</button>`).join("");
$("#proj-grid").innerHTML = PROJECTS.map(p => `<a class="proj rv" data-t="${p.type}" href="https://www.youtube.com/watch?v=${p.id}" target="_blank" rel="noopener"><div class="thumb t-${p.type}"><img src="https://i.ytimg.com/vi/${p.id}/hqdefault.jpg" alt="${p.title.en}" loading="lazy" onerror="this.remove()"><span class="play">&#9654; ${p.badge || p.views + " views"}</span></div><div class="pinfo"><div class="meta">${TYPES[p.type].en}</div><h4>${p.title.en}</h4><div class="ch">${p.sub}</div></div></a>`).join("");
let curFilter = "all", expanded = false;
const mobileMQ = window.matchMedia("(max-width:600px)");
function applyProjects() {
  const cards = [...document.querySelectorAll(".proj")];
  const match = cards.filter(c => curFilter === "all" || c.dataset.t === curFilter);
  const limit = mobileMQ.matches && !expanded ? 6 : Infinity;
  cards.forEach(c => c.classList.add("hide"));
  match.forEach((c, i) => c.classList.toggle("hide", i >= limit));
  const more = $("#projMore");
  more.hidden = !(mobileMQ.matches && match.length > 6);
  more.textContent = expanded ? "Show less" : "View all projects";
}
$("#filters").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  document.querySelectorAll("#filters button").forEach(x => x.classList.toggle("on", x === b));
  curFilter = b.dataset.f; expanded = false; applyProjects();
});
$("#projMore").addEventListener("click", () => { expanded = !expanded; applyProjects(); });
mobileMQ.addEventListener("change", applyProjects);
applyProjects();

// partners
$("#partner-grid").innerHTML = CHANNELS.map(c => `<div class="pbox rv">${c.logo ? `<img src="${c.logo}" alt="${c.name}" onerror="this.replaceWith(document.createTextNode(this.alt))">` : c.name}</div>`).join("");

// team
const initials = (n) => n.en.split(/[\s,]+/).filter(w => /^[A-Za-z]/.test(w)).map(w => w[0]).slice(0, 2).join("").toUpperCase() || "B";
$("#team-grid").innerHTML = TEAM.map((m, i) => `<div class="tcard rv"><div class="tphoto">${m.photo ? `<img src="${m.photo}" alt="">` : `<span>${initials(m.name.en === "Name Here" ? m.role : m.name)}</span>`}</div><div class="tinfo"><h4>${L(m.name)}</h4><p>${L(m.role)}</p></div></div>`).join("");

// contact / footer
$("#addr-en").textContent = SITE.address.en;
$("#phone-a").textContent = SITE.phone; $("#phone-a").href = "tel:" + SITE.phoneTel;
$("#mail-a").textContent = SITE.email; $("#mail-a").href = "mailto:" + SITE.email;
$("#yr").textContent = new Date().getFullYear();
const SOC = {
  facebook: '<path d="M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
  youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>'
};
$("#soc").innerHTML = Object.entries(SITE.social).map(([k, u]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${k}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">${SOC[k]}</svg></a>`).join("");

// static form → opens email client
$("#contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Website enquiry from " + f.get("name"))}&body=${encodeURIComponent(f.get("msg") + "\n\n" + f.get("name") + " <" + f.get("email") + ">")}`;
});

// mobile menu
const setMenu = (open) => { $("#menu").classList.toggle("open", open); $("#burger").setAttribute("aria-expanded", open); $("#burger").textContent = open ? "\u2715" : "\u2630"; };
$("#burger").setAttribute("aria-expanded", "false");
$("#burger").onclick = () => setMenu(!$("#menu").classList.contains("open"));
$("#menu").addEventListener("click", e => { if (e.target.tagName === "A") setMenu(false); });
document.addEventListener("click", e => { if (!e.target.closest(".nav")) setMenu(false); });

// reveal + counters
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".rv").forEach(el => io.observe(el));
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cio.unobserve(e.target);
  const to = +e.target.dataset.to, suf = e.target.dataset.suf; let t0;
  const step = (t) => { t0 ??= t; const p = Math.min((t - t0) / 1400, 1); e.target.textContent = Math.round(to * p) + (p === 1 ? suf : ""); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}), { threshold: .5 });
document.querySelectorAll("[data-to]").forEach(el => cio.observe(el));

// YouTube links
document.querySelectorAll("[data-yt]").forEach(el => { el.href = SITE.social.youtube + (el.dataset.yt === "sub" ? "?sub_confirmation=1" : ""); el.target = "_blank"; el.rel = "noopener"; });
