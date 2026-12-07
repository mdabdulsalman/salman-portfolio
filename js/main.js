(function () {
  const P = window.PORTFOLIO;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const set = (id, html) => { const el = $(id); if (el) el.innerHTML = html; };
  const tags = (arr) => (arr || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("");
  const linkRow = (arr) => (arr || []).map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("");

  // ---- shared: brand, footer, theme ----
  set("brand", `<span class="mono">${esc(P.person.initials)}</span>${esc(P.person.name)}`);
  set("footerName", `© ${new Date().getFullYear()} ${esc(P.person.name)}`);

  const toggle = $("themeToggle");
  if (toggle) toggle.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  });

  // ---- case study page ----
  if ($("casePage")) return renderCase();

  // ---- home page ----
  const p = P.person;
  document.title = `${p.name} · ${p.title}`;
  set("roles", (p.roles || [p.title]).map(esc).join(' <span class="sep">|</span> '));
  set("headline", (p.headline || [p.name]).map((l, i) => `<span class="${i ? "accent-line" : ""}">${esc(l)}</span>`).join(" "));
  set("tagline", esc(p.tagline));
  set("status", `<span class="dot"></span>${esc(p.status)}`);
  if ($("heroMedia")) {
    if (p.video) {
      set("heroMedia", `<video src="${esc(p.video)}"${p.photo ? ` poster="${esc(p.photo)}"` : ""} controls playsinline preload="metadata"></video>`);
    } else if (p.photo) {
      set("heroMedia", `<div class="media-ph"><img src="${esc(p.photo)}" alt="${esc(p.name)}" /><span class="play" aria-hidden="true">▶</span><span class="media-note">Intro video · coming soon</span></div>`);
    } else $("heroMedia").remove();
  }
  const li = $("heroLinkedin");
  if (li) { if (p.links.linkedin) li.href = p.links.linkedin; else li.remove(); }
  // Resume buttons: PDF if set. Without one, hero hides it and nav falls back to LinkedIn.
  const hr = $("heroResume");
  if (hr) { if (p.resume) hr.href = p.resume; else hr.remove(); }
  const nr = $("navResume");
  if (nr) {
    if (p.resume) nr.href = p.resume;
    else if (p.links.linkedin) { nr.href = p.links.linkedin; nr.textContent = "LinkedIn"; }
    else nr.remove();
  }

  set("impact", P.impact.map((m) => {
    const inner = `<div class="stat-val">${esc(m.value)}</div><div class="stat-label">${esc(m.label)}${m.href ? " →" : ""}</div>`;
    return m.href ? `<a class="stat stat-link" href="${esc(m.href)}">${inner}</a>` : `<div class="stat">${inner}</div>`;
  }).join(""));

  // Case studies: tabs on top, one case shown at a time
  const bar = (row, max, cls) => `
    <div class="cmp-row">
      <span class="cmp-l">${esc(row.label)}</span>
      <div class="cmp-track"><div class="cmp-fill ${cls}${row.estimated ? " est" : ""}" style="width:${Math.max(4, (row.n / max) * 100).toFixed(1)}%"></div></div>
      <strong class="cmp-v">${esc(row.value)}</strong>
    </div>`;
  const list = (s) => (s && s.list ? `<ul>${s.list.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "");
  set("caseTabs", P.caseStudies.map((c, i) => `
    <button class="case-tab${i === 0 ? " active" : ""}" role="tab" aria-selected="${i === 0}" data-case="${esc(c.id)}">
      <span class="eyebrow">${esc(c.kind || c.tags[0])}</span>
      <strong>${esc(c.tabTitle || c.title)}</strong>
      <span class="tab-sub">${esc(c.subtitle || "")}</span>
    </button>`).join(""));
  set("cases", P.caseStudies.map((c, i) => {
    const cmp = c.compare, max = cmp ? Math.max(cmp.before.n, cmp.after.n) : 1;
    const [left, right] = c.sections;
    const big = `<div class="cmp-big"><strong>${esc(c.headlineMetric.value)}</strong><span>${esc(c.headlineMetric.label)}</span></div>`;
    return `
    <article class="case" id="case-${esc(c.id)}" role="tabpanel"${i === 0 ? "" : " hidden"}>
      <div class="case-top">
        <div>
          <p class="label">Case study · ${esc(c.kind || c.tags[0])}</p>
          <h3 class="case-title">${esc(c.title)}</h3>
          <p class="case-sub">${esc(c.subtitle || c.summary)}</p>
          ${cmp ? `<div class="compare">
            <div class="cmp-bars">
              <p class="cmp-title">${esc(cmp.title)}, drawn to scale</p>
              ${bar(cmp.before, max, "before")}${bar(cmp.after, max, "after")}
            </div>
            ${big}
          </div>` : `<div class="compare solo">${big}</div>`}
        </div>
        <div class="scope">
          <div><span>My role</span><strong>${esc(c.role)}</strong></div>
          ${c.team ? `<div><span>Team</span><strong>${esc(c.team)}</strong></div>` : c.collaborators ? `<div><span>Worked with</span><strong>${esc(c.collaborators)}</strong></div>` : ""}
          <div><span>When</span><strong>${esc(c.company)} · ${esc(c.year)}</strong></div>
        </div>
      </div>
      <p class="case-tldr"><span class="label">The stakes</span>${esc(c.tldr)}</p>
      ${c.decision ? `<div class="decision">
        <div><p class="label">The call I made</p><p>${esc(c.decision.chose)}</p></div>
        <div><p class="label">What I cut</p><p>${esc(c.decision.cut)}</p></div>
      </div>` : ""}
      <div class="case-cols">
        <div><p class="label">${esc(left.heading)}</p>${list(left)}</div>
        <div><p class="label">${esc(right.heading)}</p>${list(right)}</div>
      </div>
      ${c.skills ? `<p class="label">PM skills in this project</p><div class="chips">${c.skills.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>` : ""}
      ${c.takeaway ? `<div class="takeaway"><span>The takeaway</span><p>${esc(c.takeaway)}</p></div>` : ""}
    </article>`;
  }).join(""));
  document.querySelectorAll(".case-tab").forEach((tab) => tab.addEventListener("click", () => {
    document.querySelectorAll(".case-tab").forEach((t) => { t.classList.toggle("active", t === tab); t.setAttribute("aria-selected", t === tab); });
    document.querySelectorAll(".case").forEach((a) => { a.hidden = a.id !== "case-" + tab.dataset.case; });
  }));

  // Product area: vision → problem and users → themes (now / next / not doing) → metrics
  const A = P.productArea;
  if (A) set("area", `
    <div class="section-head">
      <p class="eyebrow">${esc(A.eyebrow)}</p>
      <h2>${esc(A.vision)}</h2>
    </div>
    <div class="area-top">
      <div>
        <p class="area-problem">${esc(A.problem)}</p>
        <p class="label">Who it serves</p>
        <div class="chips">${A.users.map((u) => `<span class="chip">${esc(u)}</span>`).join("")}</div>
      </div>
      <div class="north-star">
        <p class="label">North-star metric</p>
        <strong>${esc(A.northStar.metric)}</strong>
        <p>${esc(A.northStar.why)}</p>
      </div>
    </div>
    <p class="label area-sub">Where it's going: three bets</p>
    <div class="themes">${A.themes.map((t, i) => `
      <div class="theme">
        <span class="step-n">0${i + 1}</span>
        <h4>${esc(t.name)}</h4>
        <p class="theme-bet">${esc(t.bet)}</p>
        <dl>
          <dt>Now</dt><dd>${esc(t.now)}</dd>
          <dt>Next</dt><dd>${esc(t.next)}</dd>
          <dt>Not doing</dt><dd class="not">${esc(t.notDoing)}</dd>
        </dl>
      </div>`).join("")}
    </div>
    <p class="label area-sub">How I know it's working</p>
    <div class="metric-row">
      <div class="metric ns"><strong>${esc(A.northStar.metric)}</strong><span>North star</span></div>
      ${A.metrics.map((m) => `<div class="metric"><strong>${esc(m.name)}</strong><span>${esc(m.feeds)}</span></div>`).join("")}
    </div>`);

  // Journey
  set("timeline", P.experience.map((e, i) => `
    <div class="j-item${i === 0 ? " now" : ""}">
      <div class="j-dates">${esc(e.dates)}</div>
      <div class="j-card">
        <h4>${esc(e.role)}</h4>
        <div class="muted small">${esc(e.org)}</div>
        <ul>${e.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      </div>
    </div>`).join(""));

  set("skills", Object.entries(P.skills).map(([k, v]) => `
    <div class="skill-group"><div class="skill-k">${esc(k)}</div><div class="tags">${tags(v)}</div></div>`).join(""));

  set("projectGrid", P.projects.map((pr) => `
    <div class="card">
      <h4>${esc(pr.title)}</h4>
      <p>${esc(pr.desc)}</p>
      <div class="tags">${tags(pr.tags)}</div>
      ${pr.links && pr.links.length ? `<div class="links">${linkRow(pr.links)}</div>` : ""}
    </div>`).join(""));

  set("aboutText", P.about.map((t) => `<p>${esc(t)}</p>`).join(""));
  set("principles", P.principles.map((x, i) => `
    <div class="principle"><span>${i + 1}</span><div><strong>${esc(x.title)}</strong><p>${esc(x.body)}</p></div></div>`).join(""));
  // Appreciation carousel: a verbatim quote gets quotation marks; a summary does not.
  set("testimonials", (P.testimonials || []).map((t) => `
    <blockquote class="kudo">
      <p>${t.quote ? `“${esc(t.quote)}”${t.context ? ` ${esc(t.context)}` : ""}` : esc(t.text)}</p>
      <footer><strong>${esc(t.name)}</strong><span>${esc(t.role)}</span></footer>
    </blockquote>`).join(""));
  const track = $("testimonials");
  const slide = (dir) => track && track.scrollBy({ left: dir * (track.clientWidth * 0.8), behavior: "smooth" });
  $("kudosPrev") && $("kudosPrev").addEventListener("click", () => slide(-1));
  $("kudosNext") && $("kudosNext").addEventListener("click", () => slide(1));

  const contact = [`<a class="btn" href="mailto:${esc(p.email)}">Email me</a>`];
  if (p.links.linkedin) contact.push(`<a class="btn btn-ghost" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`);
  if (p.links.github) contact.push(`<a class="btn btn-ghost" href="${esc(p.links.github)}" target="_blank" rel="noopener">GitHub</a>`);
  if (p.links.medium) contact.push(`<a class="btn btn-ghost" href="${esc(p.links.medium)}" target="_blank" rel="noopener">Writing</a>`);
  set("contactLinks", contact.join(""));

  // mobile menu
  const menu = $("menuBtn"), links = $("navLinks");
  menu.addEventListener("click", () => links.classList.toggle("open"));
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));

  // reveal on scroll
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.1 });
  document.querySelectorAll(".section, .impact").forEach((el) => { el.classList.add("reveal"); io.observe(el); });

  function renderCase() {
    const id = new URLSearchParams(location.search).get("id");
    const list = P.caseStudies;
    const idx = Math.max(0, list.findIndex((c) => c.id === id));
    const c = list[idx];
    const next = list[(idx + 1) % list.length];
    document.title = `${c.title} · ${P.person.name}`;
    set("casePage", `
      <p class="eyebrow">${esc(c.company)} · ${esc(c.year)} · ${esc(c.type)}</p>
      <h1 class="case-title">${esc(c.title)}</h1>
      <div class="tags">${tags(c.tags)}</div>
      <div class="case-facts">
        <div><span>Role</span>${esc(c.role)}</div>
        ${c.timeline ? `<div><span>Timeline</span>${esc(c.timeline)}</div>` : ""}
        <div><span>Outcome</span><strong class="accent">${esc(c.headlineMetric.value)}</strong> ${esc(c.headlineMetric.label)}</div>
      </div>
      <div class="tldr"><span>TL;DR</span><p>${esc(c.tldr)}</p></div>
      <article class="prose case-sections">
        ${c.sections.map((s) => `
          <section>
            <h2>${esc(s.heading)}</h2>
            ${s.body ? `<p>${esc(s.body)}</p>` : ""}
            ${s.list ? `<ul>${s.list.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
          </section>`).join("")}
      </article>
      ${c.artifacts && c.artifacts.length ? `<div class="artifacts"><h3>Artifacts</h3><div class="links">${linkRow(c.artifacts)}</div></div>` : ""}
      <a class="next-case" href="case-study.html?id=${encodeURIComponent(next.id)}"><span class="muted small">Next case study</span><strong>${esc(next.title)} →</strong></a>
    `);
  }
})();
