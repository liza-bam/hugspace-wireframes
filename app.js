/* Hugspace wireframes: one renderer for the three breakpoints, built from the planned site map and the task priorities. */
let lang = "en", dev = "desktop", page = "home", gid = "safespace", calView = "month", month = 11, year = 2026;
let filt = {cat: "all", lang: "all", day: "all"}, give = "monthly", gave = false, applied = false, role = null, pop = null, open = {};
const u = k => (UI[lang] || UI.en)[k] ?? UI.en[k];
const t = x => x == null ? "" : typeof x === "string" ? x : (x[lang] ?? x.en ?? "");
const first = x => t(x).split(/(?<=[.!?])\s+(?=[A-ZА-ЯІЇЄҐ])/)[0];
const tl = x => x == null ? [] : Array.isArray(x) ? x : (x[lang] ?? x.en ?? []);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
const tc = s => s;
/* sample values for what the site does not have yet; group data comes from the booking system */
const SAMPLE = {spots: "4 of 12 left", join: "Zoom link by email after you register", time: {"job-search": "10:00"}, theme: "Living between two homes", size: {"career-lab": 8},
  next: {"next-steps": "Next group starts Thu, Jan 8", "career-lab": "Next group starts Mon, Jan 12"}, line: {"career-lab": "Online • Mondays • 90 min • in English", "next-steps": "Online • Thursdays • 90 min • in Ukrainian and English"},
  lang: {"next-steps": ["uk", "en"], "career-lab": ["en"]}, price: {"next-steps": "Free", "career-lab": "Free"}, ein: "92-4417305",
  nums: [["1,200", "people helped"], ["450", "sessions run"], ["60", "volunteers"]], amounts: [["$25", "one support call"], ["$50", "a month of group sessions for one person"], ["$100", "training for one navigator"], ["$250", "a group for a month"]],
  roles: ["Founder", "Program director", "Warmline lead", "Volunteer coordinator", "Partnerships", "Group facilitator"], where: "Remote, Flexible, 3 hrs/week",
  partners: ["Bay Area Newcomers Network", "Pacific Peer Line"], training: "Two evening trainings before your first call, a lead on every shift, and a monthly debrief with a psychologist.",
  next: {"next-steps": "Next group starts Thu, Jan 8", "career-lab": "Next group starts Mon, Jan 12"}, after: "We reply within 5 days and set up a 20-minute intro call.", story: "“After three months in the group I found my first job here.” Olena, Safespace",
  match: "Ask your employer to match your gift; for a donor-advised fund, recommend a grant to Ukraine Liberty Fund."};
const leader = id => SITE.leaders.find(l => l.id === id);
const grp = id => SITE.groups.find(g => g.id === id);
const short = g => g.short || t(g.name).split(".")[0];
const langName = c => ({en: "English", uk: "Українська", ru: "Русский"})[c] || c;
const isP = () => dev === "phone", isT = () => dev === "tablet", isD = () => dev === "desktop" || dev === "small", isS = () => dev === "small";
const TODAY = new Date(2026, 11, 2);

/* sessions from each group's weekly schedule; groups without dates are on the waitlist */
function sessions(from, days) {
  const out = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(from); d.setDate(from.getDate() + i);
    for (const g of SITE.groups) if (g.schedule && g.schedule.weekday === d.getDay() && g.status === "open") out.push({g, d});
  }
  return out.filter(s => (filt.cat === "all" || s.g.category === filt.cat) && (filt.lang === "all" || gLang(s.g).includes(filt.lang)) && (filt.day === "all" || s.d.getDay() === +filt.day));
}
const fmt = d => u("wd")[d.getDay()] + ", " + u("month")[d.getMonth() + 1].slice(0, 3) + " " + d.getDate();
const timeOf = g => (g.schedule && g.schedule.time || SAMPLE.time[g.id] || "") + " " + u("pt");
const nextOf = g => { const s = sessions(TODAY, 42).find(x => x.g === g); return s ? fmt(s.d) + ", " + timeOf(g) : SAMPLE.next[g.id] || ""; };
const gLang = g => g.language || SAMPLE.lang[g.id] || [];
const gPrice = g => g.price ? esc(t(g.price)) : g.free ? u("free") : SAMPLE.price[g.id];
const gLine = g => esc(t(g.line)) || SAMPLE.line[g.id];
const groupsShown = () => SITE.groups.filter(g => (filt.cat === "all" || g.category === filt.cat) && (filt.lang === "all" || gLang(g).includes(filt.lang)));

/* ---------- the grid: 12 columns on desktop and small display, 8 on tablet, 4 on phone ---------- */
/* C(desktop, tablet, phone, html): one cell and its span at each breakpoint; S(cells): one section on the grid */
const C = (d, tb, p, html, cls = "") => `<div class="c ${cls}" style="--d:${d};--t:${tb};--p:${p}">${html}</div>`;
const S = (cells, id = "", cls = "") => `<section class="sec ${cls}"${id ? ` id="${id}"` : ""}><div class="wrap g">${cells}</div></section>`;
const H = (title, extra = "") => C(12, 8, 4, `<h2>${title}</h2>${extra}`);
const ul = list => `<ul>${list.map(x => `<li>${x}</li>`).join("")}</ul>`;
const personBtn = (pop, name, sub) => `<button class="person" data-pop="${pop}"><span class="ph"></span><b>${name}</b><span class="mut">${sub}</span></button>`;

/* ---------- parts on every page ---------- */
function TopBar() {
  return `<div class="topbar"><div class="wrap bar"><span class="facts3"><span>${u("free")}</span><span>${u("remote")}</span><span>${u("region")}</span></span><span>Emergency: <a href="tel:911">911</a></span></div></div>`;
}
function Header() {
  const nav = [[u("help"), "home#help"], [u("groups"), "home#calendar"], [u("whoWe"), "about"], [u("volunteer"), "volunteer"]];
  const langs = `<span class="langs">${SITE.languages.map(l => `<button class="lk ${l.code === lang ? "on" : ""}" data-lang="${l.code}">${l.code === "en" ? "EN" : "УК"}</button>`).join("")}</span>`;
  return `<header class="hdr"><div class="wrap bar"><a class="logo" data-go="home"><span class="ph sq"></span>Hugspace</a>
    ${isP() ? "" : `<nav>${nav.map(n => `<a data-go="${n[1]}">${n[0]}</a>`).join("")}</nav>`}
    <span class="sp"></span>${isD() ? `<a class="tel" href="tel:${SITE.contact.phone}">${SITE.contact.phone}</a>` : ""}${langs}
    ${isP() ? `<button class="btn" data-pop="menu">Menu</button>` : ""}<button class="btn fill" data-go="donate">${u("donate")}</button></div></header>`;
}
function BottomBar() {
  return isP() ? `<div class="bottombar"><a class="btn" href="tel:${SITE.contact.phone}">Call</a><button class="btn fill" data-go="home#book">Book</button></div>` : "";
}
function Footer() {
  const c = SITE.contact;
  return `<footer class="ftr"><div class="wrap g">
    ${C(4, 4, 4, `<h4>${u("contact")}</h4><p><a href="mailto:${c.email}">${c.email}</a><br><a href="tel:${c.phone}">${c.phone}</a></p><p>${c.legal}, ${c.address}</p><p>${t(SITE.emergency)}</p>`)}
    ${C(4, 4, 4, `<h4>${u("partners")}</h4><p>${partners().map(p => `<a>${p}</a>`).join("<br>")}</p>`)}
    ${C(4, 8, 4, `<h4>Follow us</h4><p>${SITE.socials.map(s => `<a>${s.label}</a>`).join("&emsp;")}</p><h4>${u("news")}</h4>${SignUp("news")}`)}
    ${C(12, 8, 4, `<a>${u("privacy")}</a>&emsp;<a>${u("terms")}</a>`, "legal")}</div></footer>`;
}
function SignUp(kind, g) {
  if (open["sent-" + kind]) return `<p class="msg">${kind === "news" ? "You are signed up. The next update comes at the start of the month." : "You are on the list for " + esc(short(g)) + "."}</p>`;
  return `<form class="frm" data-send="${kind}">${kind === "wait" ? `<label>Name<input></label><label>Group<input value="${esc(short(g))}"></label>` : ""}<label>${u("email")}<input type="email"></label>
    <button class="btn fill">${kind === "wait" ? u("waitlist") : "Sign up"}</button></form>`;
}

const partners = () => SITE.partners.filter(p => !p.startsWith("[")).concat(SAMPLE.partners);
const Nums = n => `<div class="nums">${SAMPLE.nums.slice(0, n).map(x => `<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div>`;

/* ---------- groups and calendar ---------- */
function Filters() {
  const opt = (k, list) => `<select class="fsel" data-fsel="${k}" aria-label="${list[0][1]}">${list.map(o => `<option value="${o[0]}" ${filt[k] === o[0] ? "selected" : ""}>${o[1]}</option>`).join("")}</select>`;
  return `<span class="fbar">${opt("cat", [["all", "Any need"], ...SITE.categories.map(c => [c.id, t(c.name)])])}${opt("lang", [["all", "Any language"], ["uk", "Українська"], ["en", "English"]])}${opt("day", [["all", "Any day"], ["2", u("wd")[2]], ["6", u("wd")[6]]])}</span>`;
}
function GroupRows() {
  const gs = groupsShown();
  const act = g => g.status === "open" ? `<button class="btn fill" data-pop="register:${g.id}">${u("register")}</button>` : `<button class="btn fill" data-pop="wait:${g.id}">${u("waitlist")}</button>`;
  if (isP()) return `<div class="grows">${gs.map(g => `<div class="grow"><h3><a data-go="group:${g.id}">${esc(t(g.name))}</a></h3><p class="mut">${gLine(g)}</p>
    <dl><dt>${u("nextDate")}</dt><dd>${nextOf(g)}</dd><dt>${u("price")}</dt><dd>${gPrice(g)}</dd><dt>Spots</dt><dd>${g.status === "open" ? SAMPLE.spots : u("wl")}</dd></dl>${act(g)}</div>`).join("")}</div>`;
  return `<table class="gtable"><thead><tr><th>Group</th><th>${u("nextDate")}</th><th>${u("price")}</th>${isT() ? "" : `<th>${u("lang")}</th>`}<th>Spots</th><th></th></tr></thead><tbody>
    ${gs.map(g => `<tr><td><a class="gname" data-go="group:${g.id}">${esc(t(g.name))}</a><span class="mut">${gLine(g)}</span></td><td>${nextOf(g)}</td><td>${gPrice(g)}</td>${isT() ? "" : `<td>${gLang(g).map(langName).join(", ")}</td>`}<td>${g.status === "open" ? SAMPLE.spots : u("wl")}</td><td class="r">${act(g)}</td></tr>`).join("")}</tbody></table>`;
}
function CalControls(withFilters) {
  return `<div class="calctl"><button class="btn" data-cal="today">Today</button><button class="btn" data-cal="prev">Previous</button><span class="mo">${u("month")[month + 1]} ${year}</span><button class="btn" data-cal="next">Next</button>
    ${withFilters ? Filters() : ""}${isP() ? "" : `<span class="sp"></span><button class="btn ${calView === "month" ? "on" : ""}" data-cal="month">Month</button><button class="btn ${calView === "list" ? "on" : ""}" data-cal="list">List</button>`}</div>`;
}
function Month(onlyG) {
  const first = new Date(year, month, 1), start = new Date(first); start.setDate(1 - first.getDay());
  const list = sessions(start, 42).filter(s => !onlyG || s.g === onlyG);
  let h = `<div class="month">${u("wd").map(w => `<div class="wd">${w}</div>`).join("")}`;
  for (let i = 0; i < 42; i++) {
    const d = new Date(start); d.setDate(start.getDate() + i);
    const ss = list.filter(s => s.d.toDateString() === d.toDateString());
    h += `<div class="day ${d.getMonth() !== month ? "out" : ""} ${d.toDateString() === TODAY.toDateString() ? "today" : ""}"><span class="n">${d.getDate()}</span>${ss.map(s => `<button class="ev" data-pop="session:${s.g.id}:${+s.d}">${s.g.schedule.time || SAMPLE.time[s.g.id] || ""} ${esc(short(s.g))}</button>`).join("")}</div>`;
  }
  return h + `</div>`;
}
function List(onlyG, days = 21) {
  const from = new Date(year, month, 1) < TODAY ? TODAY : new Date(year, month, 1);
  const list = sessions(from, days).filter(s => !onlyG || s.g === onlyG);
  if (!list.length) return `<p class="mut">No sessions in these days ${onlyG && onlyG.status !== "open" ? "· " + u("waitlist") : ""}</p>`;
  let h = "", last = "";
  for (const s of list) {
    const k = fmt(s.d);
    if (k !== last) { h += `<h4 class="dh">${k}</h4>`; last = k; }
    h += `<button class="row" data-pop="session:${s.g.id}:${+s.d}"><b>${timeOf(s.g)}</b> ${esc(t(s.g.name))}<span class="mut">, ${gLang(s.g).map(langName).join(", ")}</span></button>`;
  }
  return `<div class="list">${h}</div>`;
}
function Calendar(onlyG) {
  const view = isP() ? "list" : calView;
  return `<div class="cal">${CalControls(!onlyG)}${view === "month" ? Month(onlyG) : List(onlyG)}</div>`;
}

/* ---------- pages ---------- */
function Home() {
  const ms = SITE.mainService, counts = c => SITE.groups.filter(g => g.category === c).length;
  const booking = `<div class="embed"><b>Book a free one-on-one call</b><span>Booking calendar (Acuity): pick a day and time</span><span class="note">Asks for name, email and phone</span></div>`;
  const introText = `<h1>${first(SITE.about.why[0])}</h1><p class="lead">${t(SITE.promise)}</p>
    <ul class="progs">${SITE.about.programs.map(p => `<li><b>${t(p.name)}</b><span class="mut">${t(p.sub)}${p.status === "soon" ? ", coming soon" : ""}</span></li>`).join("")}</ul>
    <div class="acts"><a class="btn fill" data-go="home#book">${u("bookCall")}</a><a class="btn" data-go="home#calendar">${u("find")}</a></div>`;
  const book = `<div id="book"><h2>${t(ms.title)}</h2>${ms.text.map(p => `<p>${t(p)}</p>`).join("")}
    ${isP() && !open.booking ? `<button class="btn fill" data-open="booking">${u("bookCall")}</button>` : booking}
    <div class="acts"><a class="btn" href="tel:${SITE.contact.phone}">Call ${SITE.contact.phone}</a></div></div>`;
  const intro = S(C(5, 8, 4, introText) + C(7, 8, 4, book), "help-top");
  const kinds = [["talk", "Talk one-on-one", 1], ...SITE.categories.map(c => [c.id, t(c.name), counts(c.id)])];
  const help = S(H(u("help")) + kinds.map(k => C(3, 4, 4, k[0] === "talk"
      ? `<button class="kind" data-go="home#book"><b>${k[1]}</b><span>${u("bookCall")}</span></button>`
      : `<button class="kind ${filt.cat === k[0] ? "on" : ""}" data-f="cat:${k[0]}"><b>${k[1]}</b><span>${k[2]} ${k[2] === 1 && lang === "en" ? "group" : u("n")}</span></button>`)).join(""), "help");
  const cal = S(H(u("groups"), Calendar()) + C(12, 8, 4, `<h3>Groups</h3>${GroupRows()}`), "calendar");
  const about = S(C(6, 8, 4, `<h2>${u("about")}</h2><p>${t(SITE.about.who[0])}</p>`) + C(6, 8, 4, `${Nums(2)}<button class="btn" data-go="about">More about us</button>`, "end"));
  return intro + help + cal + BeforeJoin() + about + Bands();
}
function BeforeJoin() {
  const b = SITE.beforeJoin;
  const cells = C(4, 4, 4, `<h4>${u("expect")}</h4>${ul(tl(b.expect))}`) + C(4, 4, 4, `<h4>${u("notGroup")}</h4>${ul(tl(b.not))}`)
    + C(4, 8, 4, `<h4>${u("individual")}</h4><p>${t(b.individual)}</p><button class="btn" data-go="home#book">${u("consult")}</button>`);
  return isP() ? S(C(12, 8, 4, `<details><summary><h2>${u("before")}</h2></summary><div class="g">${cells}</div></details>`)) : S(H(u("before")) + cells);
}
function Bands() {
  return S(C(6, 4, 4, `<div class="band"><h3>${u("forVol")}</h3><p>${u("volLead")}</p><button class="btn fill" data-go="volunteer">See open roles</button></div>`)
    + C(6, 4, 4, `<div class="band"><h3>${u("forDon")}</h3><p>${u("donLead")}</p><button class="btn fill" data-go="donate">Give</button></div>`));
}
function Group() {
  const g = grp(gid), ls = g.leaders.map(leader).filter(Boolean);
  const cta = g.status === "open" ? `<button class="btn fill" data-pop="register:${g.id}">${u("register")}</button>` : `<button class="btn fill" data-pop="wait:${g.id}">${u("waitlist")}</button>`;
  const facts = `<div class="factbox"><dl class="facts"><dt>${u("nextDate")}</dt><dd>${nextOf(g)}</dd><dt>${u("price")}</dt><dd>${gPrice(g)}</dd><dt>${u("lang")}</dt><dd>${gLang(g).map(langName).join(", ")}</dd><dt>${u("size")}</dt><dd>${u("upTo")} ${g.size || SAMPLE.size[g.id]}</dd></dl><div class="acts">${cta}<button class="btn" data-pop="share">Share</button></div></div>`;
  const aboutB = `<p>${t(g.intro)}</p>${tl(g.about).map(p => `<p>${t(p)}</p>`).join("")}${g.outcome ? `<p><b>${t(g.outcome)}</b></p>` : ""}`;
  const fold = (title, cells, openIt) => isP() ? S(C(12, 8, 4, `<details ${openIt ? "open" : ""}><summary><h2>${title}</h2></summary><div class="g">${cells}</div></details>`)) : S(H(title) + cells);
  const leaders = `<div class="mv lead-list"><h3>${u("leaders")}</h3>${g.leadersText ? `<p class="note">${t(g.leadersText)}</p>` : ""}${ls.map(l => `<button class="lrow" data-pop="person:${l.id}"><span class="ph"></span><span><b>${t(l.name)}</b><br><span class="mut">${t(l.role)}</span></span></button>`).join("")}</div>`;
  const howB = `<div class="mv how-list"><h3>${u("how")}</h3>${ul(tl(g.how))}${g.note ? `<p class="mut">${t(g.note)}</p>` : ""}</div>`;
  const head = S(C(12, 8, 4, `<a class="mut" data-go="home#calendar">${u("groups")}</a><h1>${esc(t(g.name))}</h1><p class="lead">${gLine(g)}</p>`)
    + (isP() ? C(4, 8, 4, facts) + C(8, 8, 4, `<h2>${u("aboutGroup")}</h2>${aboutB}`) + C(4, 8, 4, howB + leaders) : C(8, 8, 4, `<h2>${u("aboutGroup")}</h2>${aboutB}` + howB, "bal-a") + C(4, 8, 4, facts + leaders, "bal-b")));
  const topics = (g.topicSets || []).map(s => fold(t(s.title) + (s.sub ? `<span class="mut sub2">${t(s.sub)}</span>` : ""),
    s.items.map(i => C(3, 4, 4, `<div class="tile">${i.month ? `<span class="mut">${u("month")[i.month]}</span>` : ""}<b>${t(i.name)}</b>${i.q ? `<i>${t(i.q)}</i>` : ""}<span>${t(i.text)}</span>${i.list ? ul(tl(i.list)) : ""}</div>`)).join(""))).join("");
  const sess = S(H(u("upcoming"), g.status === "open" ? Calendar(g) : `<p>${SAMPLE.next[g.id]}</p>${cta}`));
  return head + topics + sess + BeforeJoin() + (isP() ? `<div class="pin">${cta}</div>` : "");
}
function About() {
  const a = SITE.about;
  return S(C(7, 8, 4, `<h1>${u("whoWe")}</h1>${a.who.map(p => `<p>${t(p)}</p>`).join("")}`) + C(5, 8, 4, `<h2>${u("why")}</h2>${a.why.map(p => `<p>${t(p)}</p>`).join("")}<h2>What we have achieved</h2>${Nums(3)}`))
    + S(H(u("programs"), `<p class="lead">${t(a.programsIntro)}</p>`) + a.programs.map(p => C(4, 8, 4, `<div class="tile"><b>${t(p.name)}</b><span class="mut">${t(p.sub)}</span><span>${t(p.text)}</span>${p.status === "soon" ? `<span class="tag">Coming soon</span>` : ""}</div>`)).join(""))
    + S(H(u("team")) + a.team.map((n, i) => C(2, 2, 2, personBtn(`team:${i}`, n, SAMPLE.roles[i]))).join(""))
    + S(H(u("leaders")) + SITE.leaders.map(l => C(2, 2, 2, personBtn(`person:${l.id}`, t(l.name), t(l.role)))).join(""))
    + S(H(u("partners")) + partners().map(p => C(3, 2, 2, `<div class="logo-box">${p}</div>`)).join(""))
    + Bands();
}
function Volunteer() {
  const v = SITE.volunteer, skills = [...new Set(v.roles.flatMap(r => r.skills))];
  const roles = `<div class="rlist">${v.roles.map((r, i) => `<div class="rrow ${role === i ? "sel" : ""}"><div class="rhead"><button class="lnk" data-role="${i}">${r.name}</button><span class="mut">${r.where || SAMPLE.where}</span><button class="btn" data-apply="${i}">${u("apply")}</button></div>
      ${role === i ? `<div class="rbody"><p>${r.text || ""}</p>${r.skills.length ? `<p class="mut">${r.skills.join(", ")}</p>` : ""}<button class="btn" data-pop="share">Share</button></div>` : ""}</div>`).join("")}</div>`;
  const form = applied ? `<div class="msg"><b>Thank you.</b> ${SAMPLE.after}</div>` :
    `<form class="frm" data-send="apply"><h3>${u("form")}</h3><label>Name<input></label><label>Phone<input></label><label>${u("email")}<input></label><label>${u("languages")}<input></label>
     ${isP() ? `<p class="note">The rest is asked later by email</p>` : `<fieldset><legend>${u("wantTo")}</legend><label class="ck"><input type="checkbox"> become a warmline navigator</label><label class="ck"><input type="checkbox"> share skills</label><label class="ck"><input type="checkbox"> join as a partner</label></fieldset><label>Role<input value="${role != null ? v.roles[role].name : ""}"></label>`}
     <button class="btn fill">${u("send")}</button></form>`;
  const filters = `<div class="fbar"><select class="fsel" aria-label="Any skill"><option>Any skill</option>${skills.map(x => `<option>${x}</option>`).join("")}</select><select class="fsel" aria-label="Any language"><option>Any language</option><option>Українська</option><option>English</option><option>Русский</option></select></div>`;
  const side = `<h3>What happens next</h3><p>${SAMPLE.after}</p><h3>Warmline support and training</h3><p>${SAMPLE.training}</p><h3>Join as a partner</h3><p>In the same form: I want to join as a partner.</p>
    <h3>Ask a question</h3><p><a href="tel:${SITE.contact.phone}">${SITE.contact.phone}</a><br><a href="mailto:${SITE.contact.email}">${SITE.contact.email}</a></p><h3>Team and volunteer stories</h3><p><a data-go="about">${u("whoWe")}</a></p>`;
  return S(C(8, 8, 4, `<h1>${u("volunteer")}</h1><p class="lead">${t(v.intro)}</p>`) + C(4, 8, 4, `<p class="motto">${t(v.motto)}</p>`, "end"))
    + S(H(u("roles"), filters + roles))
    + S(C(8, 8, 4, form) + C(4, 8, 4, side), "apply");
}
function Donate() {
  const d = SITE.donateText, c = SITE.contact;
  if (gave) return S(C(8, 8, 4, `<h1>Thank you</h1><p>Receipt sent by email.</p><p><a>Change or cancel a monthly gift</a> (link in the receipt)</p><div class="acts"><button class="btn" data-pop="share">Share</button><button class="btn fill" data-go="volunteer">See open roles</button></div>`));
  const pay = `<div class="paybox"><div class="seg"><button class="${give === "monthly" ? "on" : ""}" data-give="monthly">${u("monthly")}</button><button class="${give === "once" ? "on" : ""}" data-give="once">${u("once")}</button></div>
      <div class="amts">${SAMPLE.amounts.map(a => `<button class="amt">${a[0]}<span class="mut">${a[1]}</span></button>`).join("")}<button class="amt">${u("other")}</button></div>
      <button class="btn fill wide" data-give-go>Apple Pay / Google Pay</button><div class="cardf"><label>Card number<input></label><label>MM / YY<input></label><label>CVC<input></label></div>
      <div class="acts"><button class="btn" data-give-go>Card</button><button class="btn" data-give-go>PayPal</button></div>
      <details ${open.match ? "open" : ""}><summary>Employer match, donor-advised fund</summary><p>${SAMPLE.match} EIN ${SAMPLE.ein}, ${c.legal}, ${c.address}</p></details>
      <button class="btn fill wide" data-give-go>Give</button></div>`;
  const trust = `<h2>Who you give to</h2><p>${c.legal}<br>EIN ${SAMPLE.ein}<br>${c.address}</p><p><a data-go="about">${u("whoWe")}</a></p><h2>Impact</h2>${Nums(2)}<p>${SAMPLE.story}</p>
    <div class="band"><h3>Volunteer instead, or as well</h3><button class="btn" data-go="volunteer">See open roles</button></div>`;
  return S(C(12, 8, 4, `<h1>${t(d.title)}</h1>${d.text.map(p => `<p class="lead">${t(p)}</p>`).join("")}`)) + S(C(7, 8, 4, pay) + C(5, 8, 4, trust));
}

/* ---------- pop-ups and what opens in place ---------- */
function Pop() {
  if (!pop) return "";
  const [k, a, b] = pop.split(":");
  let h = "", sheet = false;
  if (k === "session") {
    const g = grp(a), d = new Date(+b);
    h = `<h3>${esc(t(g.name))}</h3><p class="mut">This session: ${SAMPLE.theme}</p><dl class="facts"><dt>${u("when")}</dt><dd>${fmt(d)}, ${timeOf(g)}, ${g.schedule.minutes} min</dd><dt>How to join</dt><dd>Online. ${SAMPLE.join}</dd>
      <dt>${u("price")}</dt><dd>${g.price ? esc(t(g.price)) : u("free")}</dd><dt>${u("lang")}</dt><dd>${gLang(g).map(langName).join(", ")}</dd><dt>Spots</dt><dd>${SAMPLE.spots}</dd><dt>${u("contact")}</dt><dd><a>${SITE.contact.email}</a></dd></dl>
      <div class="acts"><button class="btn fill" data-pop="register:${g.id}">${u("register")}</button><button class="btn" data-pop="wait:${g.id}">${u("waitlist")}</button><button class="btn" data-pop="addcal">Add to my calendar</button></div>`;
  } else if (k === "register") {
    const g = grp(a);
    h = `<h3>${u("register")}: ${esc(short(g))}</h3><div class="embed"><b>hugspace.as.me (Acuity)</b><span>The chosen session</span><span class="note">Asks for name, email and phone; practice groups pay $30 here</span></div><div class="acts"><button class="btn fill" data-pop="confirm">Register</button></div>`;
  } else if (k === "confirm") {
    h = `<h3>Confirmation</h3><p>You are registered.</p><button class="btn fill" data-pop="addcal">Add to my calendar</button>`;
  } else if (k === "wait") { h = `<h3>${u("waitlist")}: ${esc(short(grp(a)))}</h3>${SignUp("wait", grp(a))}`;
  } else if (k === "addcal") { h = `<h3>Add to my calendar</h3><div class="acts col"><button class="btn">Google Calendar</button><button class="btn">Apple</button><button class="btn">Outlook</button></div>`;
  } else if (k === "person") {
    const l = leader(a);
    h = `<div class="pp"><span class="ph big"></span><div><h3>${t(l.name)}</h3><p class="mut">${t(l.role)}</p></div></div>${l.bio.map(p => `<p>${t(p)}</p>`).join("")}
      <h4>Their groups</h4><p>${SITE.groups.filter(g => g.leaders.includes(a)).map(g => `<a data-go="group:${g.id}">${esc(short(g))}</a>`).join(", ")}</p>`;
  } else if (k === "team") {
    h = `<div class="pp"><span class="ph big"></span><div><h3>${SITE.about.team[+a]}</h3><p class="mut">${SAMPLE.roles[+a]}</p></div></div><p>Came to the U.S. as a newcomer and now helps others settle in. Speaks Ukrainian, Russian and English.</p>`;
  } else if (k === "menu") {
    sheet = true; h = `<h3>Menu</h3><nav class="mnav"><a data-go="home#help">${u("help")}</a><a data-go="home#calendar">${u("groups")}</a><a data-go="about">${u("whoWe")}</a><a data-go="volunteer">${u("volunteer")}</a><a data-go="donate">${u("donate")}</a></nav>`;
  } else if (k === "share") {
    h = isP() ? `<h3>Share</h3><p class="mut">The phone's own share sheet opens here.</p>` : `<h3>Link copied</h3>`;
  }
  return `<div class="ov" data-close><div class="pop ${sheet ? "sheet" : ""}" onclick="event.stopPropagation()"><button class="x" data-close>Close</button>${h}</div></div>`;
}
/* ---------- shell ---------- */
const PAGES = [["home", "Home"], ["group", "Group page"], ["about", "Who we are"], ["volunteer", "Volunteer"], ["donate", "Donate"]];
const W = {phone: 390, tablet: 834, small: 1200, desktop: 1440};
let frame = null;
const devOf = w => w < 768 ? "phone" : w < 1200 ? "tablet" : w < 1440 ? "small" : "desktop";
function render() {
  const site = document.getElementById("site"), stage = document.getElementById("stage");
  if (!frame) frame = Object.keys(W).reverse().find(k => W[k] <= stage.clientWidth) || "phone";
  const w = W[frame];
  dev = devOf(w);
  const body = {home: Home, group: Group, about: About, volunteer: Volunteer, donate: Donate}[page]();
  document.getElementById("bar").innerHTML = `<b>Hugspace wireframes</b>
    <span class="grp">${PAGES.map(p => `<button class="${page === p[0] ? "on" : ""}" data-page="${p[0]}">${p[1]}</button>`).join("")}</span>
    ${page === "group" ? `<select id="gsel">${SITE.groups.map(g => `<option value="${g.id}" ${g.id === gid ? "selected" : ""}>${esc(short(g))}</option>`).join("")}</select>` : ""}
    <span class="grp">${Object.keys(W).map(d => `<button class="${frame === d ? "on" : ""}" data-dev="${d}">${d === "small" ? "Small display " + W[d] : d[0].toUpperCase() + d.slice(1) + " " + W[d]}</button>`).join("")}</span>`;
  site.className = "site " + dev; site.style.width = W[frame] + "px";
  site.innerHTML = TopBar() + Header() + `<main>${body}</main>` + Footer() + BottomBar() + Pop();
  balance(site);
  const p = site.querySelector(".pop"); if (p) p.scrollIntoView({block: "center"});
}
let lastDev = null;
/* the movable blocks (how it works, leaders) go to whichever column keeps the two columns closest in height */
function balance(site) {
  const a = site.querySelector(".bal-a"), b = site.querySelector(".bal-b");
  if (!a || !b || a.offsetTop !== b.offsetTop) return;
  const mv = [...site.querySelectorAll(".mv")], base = el => el.offsetHeight - [...el.querySelectorAll(".mv")].reduce((s, m) => s + m.offsetHeight, 0);
  const ha = base(a), hb = base(b), hs = mv.map(m => m.offsetHeight);
  let best = null;
  for (let k = 0; k < 1 << mv.length; k++) {
    let x = ha, y = hb;
    mv.forEach((m, i) => (k >> i) & 1 ? x += hs[i] : y += hs[i]);
    if (!best || Math.abs(x - y) < best.d) best = {k, d: Math.abs(x - y)};
  }
  mv.forEach((m, i) => ((best.k >> i) & 1 ? a : b).appendChild(m));
  /* still uneven with the text column taller: widen it by one column and try again */
  if (best.d > 100 && a.offsetHeight > b.offsetHeight && a.style.getPropertyValue("--d") === "8") {
    a.style.setProperty("--d", 9); b.style.setProperty("--d", 3); balance(site);
  }
}
function go(to) {
  const [p, hash] = to.split("#");
  if (p.startsWith("group:")) { page = "group"; gid = p.slice(6); } else page = p;
  pop = null; gave = false; render();
  const el = hash && document.getElementById(hash);
  if (el) el.scrollIntoView({block: "start"}); else window.scrollTo(0, 0);
}
document.addEventListener("click", e => {
  const el = e.target.closest("[data-go],[data-pop],[data-close],[data-f],[data-cal],[data-page],[data-dev],[data-lang],[data-open],[data-role],[data-apply],[data-give],[data-give-go]");
  if (!el) return;
  const d = el.dataset;
  if (d.go) { e.preventDefault(); go(d.go); return; }
  if (d.page) { page = d.page; pop = null; render(); return; }
  if (d.dev) { frame = d.dev; render(); return; }
  if (d.lang) { lang = d.lang; render(); return; }
  if (d.pop) { pop = d.pop; render(); return; }
  if (d.close !== undefined && e.target === el) { pop = null; render(); return; }
  if (d.f) { const [k, v] = d.f.split(":"); filt[k] = filt[k] === v && v !== "all" ? "all" : v; if (k === "cat" && v === "all") filt = {cat: "all", lang: "all", day: "all"}; render(); return; }
  if (d.open) { open[d.open] = !open[d.open]; render(); return; }
  if (d.role) { role = role === +d.role ? null : +d.role; render(); return; }
  if (d.apply) { role = +d.apply; render(); document.getElementById("apply").scrollIntoView(); return; }
  if (d.give) { give = d.give; render(); return; }
  if (d.giveGo !== undefined) { gave = true; render(); window.scrollTo(0, 0); return; }
  if (d.cal) {
    const c = d.cal;
    if (c === "today") { month = TODAY.getMonth(); year = TODAY.getFullYear(); }
    if (c === "prev") { month--; if (month < 0) { month = 11; year--; } }
    if (c === "next") { month++; if (month > 11) { month = 0; year++; } }
    if (c === "month" || c === "list") calView = c;
    render();
  }
});
document.addEventListener("submit", e => {
  e.preventDefault();
  const k = e.target.dataset.send;
  if (k === "apply") applied = true; else open["sent-" + k] = true;
  render();
});
document.addEventListener("change", e => { if (e.target.id === "gsel") { gid = e.target.value; render(); } if (e.target.dataset.fsel) { filt[e.target.dataset.fsel] = e.target.value; render(); } });
const q = new URLSearchParams(location.search);
if (q.get("dev")) frame = q.get("dev"); if (q.get("page")) page = q.get("page"); if (q.get("g")) gid = q.get("g");
render();
