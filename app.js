/* Hugspace wireframes: one renderer for the three breakpoints, built from the planned site map and the task priorities. */
let lang = "en", dev = "desktop", page = "home", gid = "safespace", calView = "month", month = 11, year = 2026;
let filt = {cat: "all", lang: "all", day: "all"}, give = "monthly", gave = false, applied = false, role = null, pop = null, open = {};
const u = k => (UI[lang] || UI.en)[k] ?? UI.en[k];
const t = x => x == null ? "" : typeof x === "string" ? x : (x[lang] ?? x.en ?? "");
const sentences = x => t(x).split(/(?<=[.!?])\s+(?=[A-ZА-ЯІЇЄҐ])/);
const first = x => t(x).split(/(?<=[.!?])\s+(?=[A-ZА-ЯІЇЄҐ])/)[0];
const tl = x => x == null ? [] : Array.isArray(x) ? x : (x[lang] ?? x.en ?? []);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
const tc = s => s;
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
const timeOf = g => g.schedule && g.schedule.time ? g.schedule.time + " " + u("pt") : "";
const nextOf = g => { const s = sessions(TODAY, 42).find(x => x.g === g); return s ? [fmt(s.d), timeOf(g)].filter(Boolean).join(", ") : u("wl"); };
const gLang = g => g.language || [];
const gPrice = g => g.price ? esc(t(g.price)) : g.free ? u("free") : "";
/* a definition list of the facts the site has; a missing one is skipped */
const DL = (pairs, cls = "") => `<dl class="${cls}">${pairs.filter(p => p[1]).map(p => `<dt>${p[0]}</dt><dd>${p[1]}</dd>`).join("")}</dl>`;
const gLine = g => esc(t(g.line));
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
  const names = {en: "English", uk: "Українська"};
  const langs = isP()
    ? `<span class="langs">${SITE.languages.filter(l => l.code !== lang).map(l => `<button class="lk" lang="${l.code}" data-lang="${l.code}">${names[l.code]}</button>`).join("")}</span>`
    : `<span class="langs">${SITE.languages.map(l => `<button class="lk ${l.code === lang ? "on" : ""}" lang="${l.code}" data-lang="${l.code}" aria-pressed="${l.code === lang}">${names[l.code]}</button>`).join("")}</span>`;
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
  if (open["sent-" + kind]) return `<p class="msg">Thank you.</p>`;
  return `<form class="frm" data-send="${kind}">${kind === "wait" ? `<label>Name<input></label><label>Group<input value="${esc(short(g))}"></label>` : ""}<label>${u("email")}<input type="email"></label>
    <button class="btn fill">${kind === "wait" ? u("waitlist") : "Sign up"}</button></form>`;
}

/* the footer's partner logos: names where the site gives one, else the address the logo links to */
const partners = () => SITE.partners.filter(p => !p.startsWith("[")).concat(["hmir.org", "cirh.phi.org"]);

/* ---------- groups and calendar ---------- */
function Filters() {
  const opt = (k, list) => `<select class="fsel" data-fsel="${k}" aria-label="${list[0][1]}">${list.map(o => `<option value="${o[0]}" ${filt[k] === o[0] ? "selected" : ""}>${o[1]}</option>`).join("")}</select>`;
  return `<span class="fbar">${opt("cat", [["all", "Any need"], ...SITE.categories.map(c => [c.id, t(c.name)])])}${opt("lang", [["all", "Any language"], ["uk", "Українська"], ["en", "English"]])}${opt("day", [["all", "Any day"], ["2", u("wd")[2]], ["6", u("wd")[6]]])}</span>`;
}
function GroupRows() {
  const gs = groupsShown();
  const act = g => g.status === "open" ? `<button class="btn fill" data-pop="register:${g.id}">${u("register")}</button>` : `<button class="btn fill" data-pop="wait:${g.id}">${u("waitlist")}</button>`;
  if (isP()) return `<div class="grows">${gs.map(g => `<div class="grow"><h3><a data-go="group:${g.id}">${esc(t(g.name))}</a></h3><p class="mut">${gLine(g)}</p>
    ${DL([[u("nextDate"), nextOf(g)], [u("price"), gPrice(g)]])}${act(g)}</div>`).join("")}</div>`;
  return `<table class="gtable"><thead><tr><th>Group</th><th>${u("nextDate")}</th><th>${u("price")}</th>${isT() ? "" : `<th>${u("lang")}</th>`}</tr></thead><tbody>
    ${gs.map(g => `<tr><td><a class="gname" data-go="group:${g.id}">${esc(t(g.name))}</a><span class="mut">${gLine(g)}</span><div>${act(g)}</div></td><td>${nextOf(g)}</td><td>${gPrice(g)}</td>${isT() ? "" : `<td>${gLang(g).map(langName).join(", ")}</td>`}</tr>`).join("")}</tbody></table>`;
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
    h += `<div class="day ${d.getMonth() !== month ? "out" : ""} ${d.toDateString() === TODAY.toDateString() ? "today" : ""}"><span class="n">${d.getDate()}</span>${ss.map(s => d < TODAY ? `<span class="past-ev">${s.g.schedule.time || ""} ${esc(short(s.g))}</span>` : `<button class="ev" data-pop="session:${s.g.id}:${+s.d}">${s.g.schedule.time || ""} ${esc(short(s.g))}</button>`).join("")}</div>`;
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
  /* the booking calendar (Acuity) as a placeholder shape: no dates or times are drawn, the real widget supplies them */
  const slots = `<div class="bk-days">${Array.from({length: 7}, () => "<span></span>").join("")}</div><div class="bk-slots">${Array.from({length: 6}, () => "<span></span>").join("")}</div>`;
  const booking = `<div class="booking" role="img" aria-label="Booking calendar from Acuity Scheduling">${slots}</div>`;
  const introText = `<h1>${t(SITE.tagline)}</h1><p class="lead">${first(SITE.about.why[0])} ${t(SITE.promise).split(/(?<=\.)\s+/).slice(-1)[0]}</p>
    ${isP() ? `<div class="acts"><button class="btn fill" data-open="booking">${u("bookCall")}</button></div>` : ""}
    <p class="more"><a data-go="home#calendar">${u("find")}</a></p>`;
  const book = `<div id="book" class="bookcard"><h2 class="h-card">${u("bookCall")}</h2><p class="mut">${sentences(ms.text[0])[2] || ""}</p>${booking}
    <p class="note">${u("orCall")} <a href="tel:${SITE.contact.phone}">${SITE.contact.phone}</a></p></div>`;
  const intro = S(C(5, 8, 4, introText, "mid") + (isP() && !open.booking ? "" : C(7, 8, 4, book)), "help-top", "hero");
  const kinds = [["talk", "Talk one-on-one", 1], ...SITE.categories.map(c => [c.id, t(c.name), counts(c.id)])];
  const help = S(H(u("help")) + kinds.map(k => C(3, 4, 4, k[0] === "talk"
      ? `<button class="kind" data-go="home#book"><b>${k[1]}</b><span>${t(SITE.about.programs[0].sub)}</span></button>`
      : `<button class="kind ${filt.cat === k[0] ? "on" : ""}" data-f="cat:${k[0]}"><b>${k[1]}</b><span>${k[2]} ${k[2] === 1 && lang === "en" ? "group" : u("n")}</span></button>`)).join(""), "help");
  const about = S(C(7, 8, 4, `<h2>${u("about")}</h2><p>${t(SITE.about.who[0])}</p><p class="more"><a data-go="about">More about us</a></p>`));
  const b = SITE.beforeJoin;
  const join = `<div class="join"><h3>${u("before")}</h3><h4>${u("expect")}</h4>${ul(tl(b.expect))}<h4>${u("notGroup")}</h4>${ul(tl(b.not))}<p>${t(b.individual)}</p><a class="btn" data-go="home#book">${u("consult")}</a></div>`;
  const joinCell = isP() ? C(12, 8, 4, `<details class="join"><summary><h3>${u("before")}</h3></summary>${join.replace(/^<div class="join"><h3>[^<]*<\/h3>/, "").replace(/<\/div>$/, "")}</details>`) : C(4, 8, 4, join);
  const table = C(8, 8, 4, GroupRows());
  const cal = S(H(u("groups"), Calendar()) + (isD() ? table + joinCell : joinCell + table), "calendar");
  return intro + help + about + cal + Bands();
}
function BeforeJoin() {
  const b = SITE.beforeJoin;
  const cells = C(6, 8, 4, `<h4>${u("expect")}</h4>${ul(tl(b.expect))}<h4>${u("notGroup")}</h4>${ul(tl(b.not))}`)
    + C(6, 8, 4, `<h4>${u("individual")}</h4><p>${t(b.individual)}</p><button class="btn" data-go="home#book">${u("consult")}</button>`);
  return isP() ? S(C(12, 8, 4, `<details><summary><h2>${u("before")}</h2></summary><div class="g">${cells}</div></details>`)) : S(H(u("before")) + cells);
}
function Bands() {
  return S(C(6, 4, 4, `<div class="band"><h3>${u("form")}</h3><p>${t(SITE.volunteer.motto)}</p><button class="btn fill" data-go="volunteer">See open roles</button></div>`)
    + C(6, 4, 4, `<div class="band"><h3>${t(SITE.donateText.title)}</h3><p>${t(SITE.donateText.text[1])}</p><button class="btn fill" data-go="donate">Give</button></div>`));
}
function Group() {
  const g = grp(gid), ls = g.leaders.map(leader).filter(Boolean);
  const cta = g.status === "open" ? `<button class="btn fill" data-pop="register:${g.id}">${u("register")}</button>` : `<button class="btn fill" data-pop="wait:${g.id}">${u("waitlist")}</button>`;
  const facts = `<div class="factbox">${DL([[u("nextDate"), nextOf(g)], [u("price"), gPrice(g)], [u("lang"), gLang(g).map(langName).join(", ")], [u("size"), g.size ? u("upTo") + " " + g.size : ""]], "facts")}<div class="acts">${cta}<button class="btn" data-pop="share">Share</button></div></div>`;
  const aboutB = `<p>${t(g.intro)}</p>${tl(g.about).map(p => `<p>${t(p)}</p>`).join("")}${g.outcome ? `<p><b>${t(g.outcome)}</b></p>` : ""}`;
  const fold = (title, cells, openIt) => isP() ? S(C(12, 8, 4, `<details ${openIt ? "open" : ""}><summary><h2>${title}</h2></summary><div class="g">${cells}</div></details>`)) : S(H(title) + cells);
  const leaders = `<div class="mv lead-list"><h3>${u("leaders")}</h3>${g.leadersText ? `<p class="note">${t(g.leadersText)}</p>` : ""}${ls.map(l => `<button class="lrow" data-pop="person:${l.id}"><span class="ph"></span><span><b>${t(l.name)}</b><br><span class="mut">${t(l.role)}</span></span></button>`).join("")}</div>`;
  const howB = `<div class="mv how-list"><h3>${u("how")}</h3>${ul(tl(g.how))}${g.note ? `<p class="mut">${t(g.note)}</p>` : ""}</div>`;
  const head = S(C(12, 8, 4, `<a class="mut" data-go="home#calendar">${u("groups")}</a><h1>${esc(t(g.name))}</h1><p class="lead">${gLine(g)}</p>`)
    + (isP() ? C(4, 8, 4, facts) + C(8, 8, 4, `<h2>${u("aboutGroup")}</h2>${aboutB}`) + C(4, 8, 4, howB + leaders) : C(8, 8, 4, `<h2>${u("aboutGroup")}</h2>${aboutB}` + howB, "bal-a") + C(4, 8, 4, facts + leaders, "bal-b")));
  const topics = (g.topicSets || []).map(s => fold(t(s.title) + (s.sub ? `<span class="mut sub2">${t(s.sub)}</span>` : ""),
    s.items.map(i => C(3, 4, 4, `<div class="tile">${i.month ? `<span class="mut">${u("month")[i.month]}</span>` : ""}<b>${t(i.name)}</b>${i.q ? `<i>${t(i.q)}</i>` : ""}<span>${t(i.text)}</span>${i.list ? ul(tl(i.list)) : ""}</div>`)).join(""))).join("");
  const sess = S(H(u("upcoming"), g.status === "open" ? Calendar(g) : cta));
  return head + topics + sess + BeforeJoin() + (isP() ? `<div class="pin">${cta}</div>` : "");
}
function About() {
  const a = SITE.about;
  return S(C(7, 8, 4, `<h1>${u("whoWe")}</h1>${a.who.map(p => `<p>${t(p)}</p>`).join("")}`) + C(5, 8, 4, `<h2>${u("why")}</h2>${a.why.map(p => `<p>${t(p)}</p>`).join("")}`))
    + S(H(u("programs"), `<p class="lead">${t(a.programsIntro)}</p>`) + a.programs.map(p => C(4, 8, 4, `<div class="tile"><b>${t(p.name)}</b><span class="mut">${t(p.sub)}</span><span>${t(p.text)}</span>${p.status === "soon" ? `<span class="tag">Coming soon</span>` : ""}</div>`)).join(""))
    + S(H(u("team")) + a.team.map(n => C(2, 2, 2, `<div class="person"><span class="ph"></span><b>${n}</b></div>`)).join(""))
    + S(H(u("leaders")) + SITE.leaders.map(l => C(2, 2, 2, personBtn(`person:${l.id}`, t(l.name), t(l.role)))).join(""))
    + S(H(u("partners")) + partners().map(p => C(3, 2, 2, `<div class="logo-box">${p}</div>`)).join(""))
    + Bands();
}
function Volunteer() {
  const v = SITE.volunteer, skills = [...new Set(v.roles.flatMap(r => r.skills))];
  const roles = `<div class="rlist">${v.roles.map((r, i) => `<div class="rrow ${role === i ? "sel" : ""}"><div class="rhead"><button class="lnk" data-role="${i}">${r.name}</button><span class="mut">${r.where || ""}</span><button class="btn" data-apply="${i}">${u("apply")}</button></div>
      ${role === i ? `<div class="rbody"><p>${r.text || ""}</p>${r.skills.length ? `<p class="mut">${r.skills.join(", ")}</p>` : ""}<button class="btn" data-pop="share">Share</button></div>` : ""}</div>`).join("")}</div>`;
  const form = applied ? `<div class="msg"><b>Thank you.</b></div>` :
    `<form class="frm" data-send="apply"><h3>${u("form")}</h3><label>Name<input></label><label>Phone<input></label><label>${u("email")}<input></label><label>${u("languages")}<input></label>
     ${isP() ? `<p class="note">The rest is asked later by email</p>` : `<fieldset><legend>${u("wantTo")}</legend><label class="ck"><input type="checkbox"> become a warmline navigator</label><label class="ck"><input type="checkbox"> share skills</label><label class="ck"><input type="checkbox"> join as a partner</label></fieldset><label>Role<input value="${role != null ? v.roles[role].name : ""}"></label>`}
     <button class="btn fill">${u("send")}</button></form>`;
  const filters = `<div class="fbar"><select class="fsel" aria-label="Any skill"><option>Any skill</option>${skills.map(x => `<option>${x}</option>`).join("")}</select><select class="fsel" aria-label="Any language"><option>Any language</option><option>Українська</option><option>English</option><option>Русский</option></select></div>`;
  const side = `<h3>Join as a partner</h3><p>In the same form: I want to join as a partner.</p>
    <h3>Ask a question</h3><p><a href="tel:${SITE.contact.phone}">${SITE.contact.phone}</a><br><a href="mailto:${SITE.contact.email}">${SITE.contact.email}</a></p><h3>Team and volunteer stories</h3><p><a data-go="about">${u("whoWe")}</a></p>`;
  return S(C(8, 8, 4, `<h1>${u("volunteer")}</h1><p class="lead">${t(v.intro)}</p><p class="motto">${t(v.motto)}</p>`) + C(4, 8, 4, side))
    + S(H(u("roles"), filters + roles))
    + S(C(12, 8, 4, form), "apply");
}
function Donate() {
  const d = SITE.donateText, c = SITE.contact;
  const pay = `<div class="paybox"><h2>${u("give")}</h2><div class="acts"><a class="btn fill">PayPal</a><a class="btn fill">Card</a></div></div>`;
  const trust = `<h2>Who you give to</h2><p>${c.legal}<br>${c.address}</p><p><a data-go="about">${u("whoWe")}</a></p>
    <div class="band"><h3>Volunteer instead, or as well</h3><button class="btn" data-go="volunteer">See open roles</button></div>`;
  return S(C(7, 8, 4, `<h1>${t(d.title)}</h1>${d.text.map(p => `<p class="lead">${t(p)}</p>`).join("")}${pay}`) + C(5, 8, 4, trust));
}

/* ---------- pop-ups and what opens in place ---------- */
function Pop() {
  if (!pop) return "";
  const [k, a, b] = pop.split(":");
  let h = "", sheet = false;
  if (k === "session") {
    const g = grp(a), d = new Date(+b);
    const set = (g.topicSets || [])[0], theme = set && set.items.find(i => i.month === d.getMonth() + 1);
    h = `<h3>${esc(t(g.name))}</h3>${theme ? `<p class="mut">${u("month")[theme.month]}: ${t(theme.name)}</p>` : ""}${DL([[u("when"), [fmt(d), timeOf(g), g.schedule.minutes + " min"].filter(Boolean).join(", ")], [u("price"), gPrice(g)], [u("lang"), gLang(g).map(langName).join(", ")], [u("contact"), `<a>${SITE.contact.email}</a>`]], "facts")}
      <div class="acts"><button class="btn fill" data-pop="register:${g.id}">${u("register")}</button><button class="btn" data-pop="wait:${g.id}">${u("waitlist")}</button><button class="btn" data-pop="addcal">Add to my calendar</button></div>`;
  } else if (k === "register") {
    const g = grp(a);
    h = `<h3>${u("register")}: ${esc(short(g))}</h3><div class="embed"><b>hugspace.as.me (Acuity)</b><span>The chosen session</span></div><div class="acts"><button class="btn fill" data-pop="confirm">Register</button></div>`;
  } else if (k === "confirm") {
    h = `<h3>Confirmation</h3><p>You are registered.</p><button class="btn fill" data-pop="addcal">Add to my calendar</button>`;
  } else if (k === "wait") { h = `<h3>${u("waitlist")}: ${esc(short(grp(a)))}</h3><div class="embed"><b>Waitlist form</b></div>`;
  } else if (k === "addcal") { h = `<h3>Add to my calendar</h3><div class="acts col"><button class="btn">Google Calendar</button><button class="btn">Apple</button><button class="btn">Outlook</button></div>`;
  } else if (k === "person") {
    const l = leader(a);
    h = `<div class="pp"><span class="ph big"></span><div><h3>${t(l.name)}</h3><p class="mut">${t(l.role)}</p></div></div>${l.bio.map(p => `<p>${t(p)}</p>`).join("")}
      <h4>Their groups</h4><p>${SITE.groups.filter(g => g.leaders.includes(a)).map(g => `<a data-go="group:${g.id}">${esc(short(g))}</a>`).join(", ")}</p>`;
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
/* the movable blocks (how it works, leaders) and the split (8/4 or 9/3) are tried in every combination; the one where the two columns end closest wins */
function balance(site) {
  const a = site.querySelector(".bal-a"), b = site.querySelector(".bal-b");
  if (!a || !b || a.offsetTop !== b.offsetTop) return;
  const mv = [...site.querySelectorAll(".mv")], place = (split, k) => {
    a.style.setProperty("--d", split[0]); b.style.setProperty("--d", split[1]);
    mv.forEach((m, i) => ((k >> i) & 1 ? a : b).appendChild(m));
    return Math.abs(a.offsetHeight - b.offsetHeight);
  };
  let best = null;
  for (const split of [[8, 4], [9, 3]]) for (let k = 0; k < 1 << mv.length; k++) {
    const d = place(split, k) + (split[0] === 9 ? 40 : 0);
    if (!best || d < best.d) best = {split, k, d};
  }
  place(best.split, best.k);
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
