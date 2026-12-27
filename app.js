// AdDIE Lab site: renders the shared CV record, runs the page controls, and starts the 3D scene when allowed.
(() => {
  "use strict";
  const data = window.__cvSiteData || {};
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const put = (name, html) => { const el = $(`[data-list="${name}"]`); if (el) el.innerHTML = html; };
  const url = (v) => /^https?:\/\//.test(v || "") ? v.replace("http://dx.doi.org/", "https://doi.org/") : "";
  const num = (v) => Number(v).toLocaleString("en-US");
  const link = (href, text) => href ? `<a href="${esc(href)}">${esc(text)}</a>` : esc(text);
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };

  /* Lab members as they appear in author lists. Add new students here. */
  const LAB = {
    Awoyemi: /\bAwoyemi\b/, Abu: /\bAbu,\s*S\b/, Uddin: /\bUddin,\s*M\b/, Olowolafe: /\bOlowolafe\b/, Sharma: /\bSharma,\s*V\b/,
    Ghooreian: /\bGhooreian\b/, Ogunniran: /\bOgunniran\b/, Searight: /\bSearight\b/, Amayou: /\bAmayou\b/
  };
  const authors = (text) => {
    let html = esc(text).replace(/Moon, J\./g, "<b>Moon, J.</b>");
    for (const [name, test] of Object.entries(LAB)) if (test.test(text)) html = html.replace(new RegExp(`\\b${name},(\\s*[A-Z]\\.)+`, "g"), "<b>$&</b>");
    return html;
  };
  const cover = (venue) => window.__journalCovers?.[String(venue).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, "")];
  const stop = (s) => /[.!?]$/.test(s) ? s : `${s}.`;
  const doiOf = (v = "") => (v.match(/10\.\d{4,9}\/[-._;()/:A-Z0-9]+/i) || [""])[0].replace(/[)\].,;]+$/, "");
  const apa = (p) => `${p.authors} (${/in press/i.test(p.status) ? "in press" : p.year}). ${stop(p.title)} ${stop(p.venue)}${url(p.link) ? ` ${url(p.link)}` : ""}`;
  const bib = (p) => { const e = (s) => String(s).replace(/&/g, "\\&"), doi = doiOf(p.link); return `@article{${p.authors.split(",")[0].replace(/\W/g, "")}${p.year}${p.title.split(" ")[0].replace(/\W/g, "")},\n  author = {${e(p.authors)}},\n  title = {${e(p.title)}},\n  journal = {${e(p.venue)}},\n  year = {${p.year}}${doi ? `,\n  doi = {${doi}}` : ""}${p.status ? `,\n  note = {${p.status}}` : ""}\n}`; };

  // TODO: doi.org does not know this DOI (2026-12-25). It is shown as text until it resolves.
  const unregistered = new Set(["10.7468/mathedu.2024.63.2.1"]);
  const where = (p) => unregistered.has(doiOf(p.link)) ? "" : url(p.link);

  /* Lists that open with a few items */
  const open = {}, state = { q: "", tag: "", who: "", cat: "" };
  let shown = [];
  function more(name, total, short, noun) {
    const b = $(`[data-more="${name}"]`);
    b.parentElement.hidden = total <= short;
    b.textContent = open[name] ? "Show fewer" : `Show all ${total} ${noun}`;
    b.setAttribute("aria-expanded", String(!!open[name]));
  }
  function publications() {
    const all = data.publications || [], q = state.q.trim().toLowerCase();
    const by = (p) => !state.who || (state.who === "lab" ? Object.values(LAB).some((t) => t.test(p.authors)) : LAB[state.who]?.test(p.authors));
    const list = all.filter((p) => (!state.tag || (p.tags || []).includes(state.tag)) && by(p) && (!q || `${p.title} ${p.authors} ${p.venue} ${p.year}`.toLowerCase().includes(q)));
    shown = open.pubs ? list : list.slice(0, 8);
    put("pubs", shown.map((p, i) => {
      const f = cover(p.venue), href = where(p), doi = doiOf(p.link);
      return `<li>${f ? `<img class="cover" src="assets/img/journal-covers/thumb/${esc(f)}" alt="" width="58" height="78" loading="lazy">` : '<span class="blank" aria-hidden="true"></span>'}<div>
        <p class="t">${link(href, p.title)}</p>
        <p class="a">${authors(p.authors)}</p>
        <p class="v"><i>${esc(p.venue)}</i>, ${esc(p.year)}${p.status ? `. ${esc(p.status)}` : ""}</p>
        <p class="act">${doi ? href ? `<a href="https://doi.org/${esc(doi)}" aria-label="DOI for ${esc(p.title)}">DOI</a>` : `<span>DOI ${esc(doi)}</span>` : ""}<button type="button" data-copy="apa" data-i="${i}" aria-label="Copy citation for ${esc(p.title)}">Copy citation</button><button type="button" data-copy="bib" data-i="${i}" aria-label="Copy BibTeX for ${esc(p.title)}">BibTeX</button></p>
      </div></li>`;
    }).join(""));
    $("#count").textContent = list.length === all.length ? `${all.length} journal articles` : `${list.length} of ${all.length} journal articles`;
    more("pubs", list.length, 8, "articles");
  }
  // The newest articles that have a DOI and a lab student among the authors.
  function picks() {
    const list = (data.publications || []).filter((p) => doiOf(p.link) && where(p) && Object.values(LAB).some((t) => t.test(p.authors))).sort((a, b) => b.year - a.year).slice(0, 6);
    put("picks", list.map((p) => { const f = cover(p.venue), doi = doiOf(p.link); return `<li>
      <p class="from">${f ? `<img class="cover" src="assets/img/journal-covers/thumb/${esc(f)}" alt="" width="58" height="78" loading="lazy">` : ""}<span>${esc(p.venue)}, ${esc(p.year)}</span></p>
      <div><p class="t">${esc(p.title)}</p><p class="a">${authors(p.authors)}</p></div>
      <p class="foot-row"><a href="https://doi.org/${esc(doi)}">doi.org/${esc(doi)}</a></p></li>`; }).join(""));
  }
  function news() {
    const list = [...(data.news || [])].sort((a, b) => String(b.date).localeCompare(String(a.date)));
    put("news", (open.news ? list : list.slice(0, 6)).map((n) => `<li>${esc(n.text)}<span class="soft">${esc(new Date(`${n.date}T12:00:00`).toLocaleDateString("en-US", { month: "long", year: "numeric" }))}, ${esc(n.type)}</span></li>`).join(""));
    more("news", list.length, 6, "updates");
  }
  const grant = (g) => `<li><span class="t">${esc(g.title)}</span><span class="amt">${esc(g.amount || "")}</span><span class="m">${String(g.meta || "").split(" | ").map(esc).join("<br>")}</span></li>`;

  /* Everything that comes from the CV record. It runs again when a newer record arrives. */
  function record(live) {
    const tag = $("#tag"), kept = state.tag;
    tag.innerHTML = `<option value="">All topics</option>${[...new Set((data.publications || []).flatMap((p) => p.tags || []))].sort().map((t) => `<option>${esc(t)}</option>`).join("")}`;
    tag.value = kept;
    publications(); picks(); news();
    put("chapters", (data.bookChapters || []).map((c) => `<li><b>${link(url(c.link), c.title)}</b><span class="soft">${authors(c.authors)} (${esc(c.year)}). In <i>${esc(c.bookTitle)}</i>. ${esc(c.publisher)}${c.status ? `. ${esc(c.status)}` : ""}</span></li>`).join(""));
    put("talks", (data.talks || []).map((t) => `<li><b>${esc(t.title)}</b><span class="soft">${esc(t.meta)}</span></li>`).join(""));
    put("honors", (data.honors || []).map((h) => `<li>${esc(h)}</li>`).join(""));
    put("funded", (data.grants?.funded || []).map(grant).join(""));
    put("pending", (data.grants?.pending || []).map(grant).join(""));
    const gp = data.grantPortfolio;
    if (gp) put("grantsum", `$${num(gp.fundedTotal)} across ${num(gp.fundedCount)} awards. $${num(gp.pendingTotal)} requested in ${num(gp.pendingCount)} pending proposals.`);
    const works = new Map();
    for (const w of [...(data.publications || []), ...(data.bookChapters || [])]) works.set(String(w.title).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(), w.authors || "");
    $$("[data-coauthor]").forEach((el) => {
      const n = [...works.values()].filter((a) => LAB[el.dataset.coauthor]?.test(a)).length, p = $(".co", el);
      p.hidden = !n;
      p.textContent = `${n} published ${n === 1 ? "work" : "works"} with the lab`;
    });
    const when = new Date(data.generatedAt || "");
    if (!Number.isNaN(when.getTime())) $("[data-sync]").textContent = `${live ? "Read live from the CV record" : "Record"} of ${when.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}.`;
  }

  /* Projects. Learning games and Cobot Lab have their own entries, so this list leaves them out. */
  const elsewhere = new Set(["ethobot-vr", "reboot-seoul-2050", "cobot-lab"]);
  const privateRepos = new Set(["TeachPlay"]);
  const offline = new Set(["https://thecrimsonthread.vercel.app"]); // TODO: returned 404 on 2026-12-25, add the new address when there is one
  const projects = (window.__cvProjects?.projects || []).filter((p) => !elsewhere.has(p.name));
  const thumb = (src) => String(src).replace(/img\/projects\/(.+)\.\w+$/, "img/projects/thumb/$1.webp");
  function projectList() {
    const list = projects.filter((p) => !state.cat || p.category === state.cat);
    put("projects", (open.projects ? list : list.slice(0, 8)).map((p) => {
      const repo = privateRepos.has(p.name) ? "" : url(p.repo), live = offline.has(p.live) ? "" : url(p.live);
      return `<li><img src="${esc(thumb(p.thumb || p.portfolioImage))}" alt="${esc(p.imageAlt || "")}" width="640" height="400" loading="lazy" decoding="async"><h4>${esc(p.title)}</h4><p>${esc(p.summary)}</p>${live || repo ? `<p class="links">${live ? `<a href="${esc(live)}" aria-label="Open ${esc(p.title)}">Open</a>` : ""}${repo ? `<a href="${esc(repo)}" aria-label="Source code of ${esc(p.title)}">Source code</a>` : ""}</p>` : ""}</li>`;
    }).join(""));
    more("projects", list.length, 8, "projects");
    $$('[data-list="cats"] button').forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === state.cat)));
  }
  put("cats", [{ id: "", label: "All" }, ...(window.__cvProjects?.categories || [])].map((c) => `<button type="button" data-cat="${esc(c.id)}">${esc(c.label)}</button>`).join(""));

  /* Citations per year. The fallback was read from Google Scholar on 2026-12-26. */
  const scholar = { total: 3919, h: 29, i10: 52, asOf: "December 2026", years: [[2020, 37], [2021, 98], [2022, 151], [2023, 213], [2024, 488], [2025, 1121], [2026, 1689]] };
  function impact() {
    const top = Math.max(...scholar.years.map(([, n]) => n));
    put("chart", scholar.years.map(([y, n]) => `<li><div class="bar" style="--v:${(n / top).toFixed(4)}"><span>${num(n)}</span></div><span class="y">${y}</span></li>`).join(""));
    put("impactnote", `${num(scholar.total)} citations to Dr. Moon's work, h-index ${scholar.h}, i10-index ${scholar.i10}. Google Scholar, ${scholar.asOf}.`);
  }

  record(false); projectList(); impact();
  $("#who").insertAdjacentHTML("beforeend", Object.keys(LAB).map((n) => `<option>${n}</option>`).join(""));
  $("#q").addEventListener("input", (e) => { state.q = e.target.value; publications(); });
  $("#tag").addEventListener("change", (e) => { state.tag = e.target.value; publications(); });
  $("#who").addEventListener("change", (e) => { state.who = e.target.value; publications(); });
  $('[data-list="cats"]').addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { state.cat = b.dataset.cat; projectList(); } });
  $$("[data-more]").forEach((b) => b.addEventListener("click", () => {
    const k = b.dataset.more;
    open[k] = !open[k];
    ({ news, pubs: publications, projects: projectList })[k]();
    if (!open[k]) b.scrollIntoView({ block: "center" });
  }));
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-copy]");
    if (!b) return;
    const p = shown[b.dataset.i], label = b.dataset.copy === "bib" ? "BibTeX" : "Copy citation";
    try { await navigator.clipboard.writeText(b.dataset.copy === "bib" ? bib(p) : apa(p)); b.textContent = "Copied"; } catch { b.textContent = "Copy failed"; }
    setTimeout(() => { b.textContent = label; }, 1400);
  });

  /* The CV site publishes the current record. Older or broken copies are ignored. */
  const CV = "https://educatian.github.io/cv/assets/";
  const KEYS = ["generatedAt", "publications", "bookChapters", "workingPapers", "grants", "grantPortfolio", "stats", "talks", "news", "honors", "teaching"];
  const getJson = async (name) => { const r = await fetch(CV + name, { cache: "no-cache" }); return r.ok ? r.json() : null; };
  async function sync() {
    if (location.protocol === "file:") return;
    try {
      const fresh = await getJson("site-data.generated.json");
      if (fresh && Array.isArray(fresh.publications) && !(Date.parse(fresh.generatedAt) < Date.parse(data.generatedAt))) {
        KEYS.forEach((k) => { if (fresh[k] != null) data[k] = fresh[k]; });
        record(true);
        window.__addieCourses?.render();
      }
    } catch { /* offline: the bundled record stays */ }
    try {
      const a = await getJson("research-analytics-scholar.json"), s = a?.summary || {};
      const years = (a?.annualCitations || []).filter((y) => Number(y.citations) > 0);
      if (Number(s.totalCitations) >= scholar.total && years.length) {
        const when = new Date(a.generatedAt || "");
        Object.assign(scholar, { total: s.totalCitations, h: s.hIndex || scholar.h, i10: s.i10Index || scholar.i10, years: years.map((y) => [y.year, y.citations]) });
        if (!Number.isNaN(when.getTime())) scholar.asOf = when.toLocaleDateString("en-US", { month: "long", year: "numeric" });
        impact();
      }
    } catch { /* keep the checked fallback */ }
  }
  sync();

  $("[data-contact]").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    location.href = `mailto:jmoon19@ua.edu?subject=${encodeURIComponent(`AdDIE Lab inquiry from ${f.get("name")}`)}&body=${encodeURIComponent(`Name: ${f.get("name")}\nEmail: ${f.get("email")}\n\n${f.get("message")}`)}`;
  });

  /* Theme */
  const themeButton = $("#theme");
  function setTheme(name, save) {
    root.dataset.theme = name;
    themeButton.textContent = name === "dark" ? "Light" : "Dark";
    themeButton.setAttribute("aria-label", `Switch to the ${name === "dark" ? "light" : "dark"} theme`);
    $('meta[name="theme-color"]').setAttribute("content", name === "dark" ? "#0c1019" : "#f6f7f7");
    if (save) store.set("addie-theme", name);
    document.dispatchEvent(new Event("themechange"));
  }
  setTheme(root.dataset.theme || "light");
  themeButton.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark", true));

  /* Navigation */
  const nav = $("#nav"), menu = $("#menu");
  const toggle = (v) => { nav.classList.toggle("open", v); menu.setAttribute("aria-expanded", String(v)); menu.textContent = v ? "Close" : "Menu"; };
  menu.addEventListener("click", () => toggle(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) toggle(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { toggle(false); menu.focus(); } });
  const links = $$("a", nav), marks = links.map((a) => $(a.getAttribute("href")));
  const spy = () => {
    let on = -1;
    marks.forEach((m, i) => { if (m.getBoundingClientRect().top < innerHeight * 0.4) on = i; });
    links.forEach((a, i) => i === on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  };

  /* A link such as #news scrolls before the CV record has set the heights above it, and then stops in the wrong place.
     Set the position again while the page settles, until the visitor moves. Back and reload keep their own position. */
  const goal = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  if (goal && performance.getEntriesByType("navigation")[0]?.type === "navigate") {
    const moves = ["wheel", "touchstart", "pointerdown", "keydown"];
    const settle = new ResizeObserver(() => goal.scrollIntoView({ behavior: "instant" }));
    const stop = () => { settle.disconnect(); moves.forEach((n) => removeEventListener(n, stop)); };
    settle.observe($("main"));
    moves.forEach((n) => addEventListener(n, stop, { passive: true }));
    setTimeout(stop, 5000);
  }

  /* Stills viewer */
  const viewer = $("#viewer"), pic = $("img", viewer), cap = $("#viewer-c");
  let set = [], at = 0;
  const show = () => { const b = set[at], alt = $("img", b).alt; pic.src = b.dataset.still; pic.alt = alt; cap.textContent = `${alt}. ${at + 1} of ${set.length}.`; };
  const view = (b) => { set = $$("[data-still]", b.closest(".stills")); at = set.indexOf(b); show(); viewer.showModal(); };
  const step = (n) => { at = (at + n + set.length) % set.length; show(); };
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-still]"); if (b) view(b); });
  viewer.addEventListener("click", (e) => { if (e.target === viewer || e.target.closest("[data-close]")) viewer.close(); const s = e.target.closest("[data-step]"); if (s) step(Number(s.dataset.step)); });
  viewer.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });

  /* 3D scene */
  const canvas = $("#scene"), motion = $("#motion");
  const flat = () => { root.className = "no-scene"; motion.textContent = "3D on"; motion.setAttribute("aria-label", "Turn 3D on"); };
  motion.setAttribute("aria-label", "Turn 3D off");
  if (!root.classList.contains("scene-on")) flat();
  motion.addEventListener("click", () => { store.set("addie-scene", root.classList.contains("scene-on") ? "off" : "on"); scrollTo(0, 0); location.reload(); });
  let queued = false;
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; spy(); }); } }, { passive: true });
  spy();
  if (root.classList.contains("scene-on")) {
    addEventListener("scenefail", flat);
    // The still image matches the first frame, so the scene can wait.
    // It starts with the first movement of the visitor. Larger screens also start it after three seconds.
    const files = ["./assets/scene/lab.js", "./assets/scene/stage.js", "./assets/vendor/three/three.module.min.js", "./assets/vendor/three/three.core.min.js"];
    const signs = ["pointermove", "pointerdown", "touchstart", "wheel", "scroll", "keydown"];
    let begun = false;
    const boot = () => {
      if (begun) return;
      begun = true;
      signs.forEach((n) => removeEventListener(n, boot));
      import(files[0]).then((m) => m.start(canvas)).then(() => root.classList.add("live")).catch((err) => { console.warn("3D scene unavailable:", err); flat(); });
    };
    const ready = () => {
      files.forEach((href) => document.head.append(Object.assign(document.createElement("link"), { rel: "modulepreload", href })));
      signs.forEach((n) => addEventListener(n, boot, { passive: true }));
      if (scrollY > 0) boot(); else if (innerWidth > 750) setTimeout(boot, 3000);
    };
    if (document.readyState === "complete") ready(); else addEventListener("load", ready);
  }
})();
