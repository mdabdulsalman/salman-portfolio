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
  set("status", `<span class="dot"></span>${esc(p.status)}`);
  set("heroName", esc(p.name));
  set("heroTitle", esc(p.title));
  set("tagline", esc(p.tagline));
  set("location", esc(p.location));
  // Resume buttons: use the PDF if set, otherwise fall back to LinkedIn.
  ["navResume", "heroResume"].forEach((id) => {
    const el = $(id); if (!el) return;
    if (p.resume) el.href = p.resume;
    else if (p.links.linkedin) { el.href = p.links.linkedin; el.textContent = id === "navResume" ? "LinkedIn" : "View LinkedIn"; }
    else el.remove();
  });
  set("heroPhoto", p.photo
    ? `<img src="${esc(p.photo)}" alt="Photo of ${esc(p.name)}" />`
    : `<div class="avatar">${esc(p.initials)}</div>`);

  set("creds", P.credentials.map((c) => `
    <div class="cred">
      <div class="cred-mark">${esc(c.name.charAt(0))}</div>
      <div><strong>${esc(c.name)}</strong><span>${esc(c.label)}</span></div>
    </div>`).join(""));

  set("impact", P.impact.map((m) => `
    <div class="stat"><div class="stat-val">${esc(m.value)}</div><div class="stat-label">${esc(m.label)}</div></div>`).join(""));

  set("cases", P.caseStudies.map((c, i) => `
    <a class="case-card" href="case-study.html?id=${encodeURIComponent(c.id)}">
      <div class="case-num">0${i + 1}</div>
      <div class="case-body">
        <div class="case-meta">${esc(c.company)} · ${esc(c.year)} · <em>${esc(c.type)}</em></div>
        <h3>${esc(c.title)}</h3>
        <p>${esc(c.summary)}</p>
        <div class="tags">${tags(c.tags)}</div>
      </div>
      <div class="case-metric">
        <div class="stat-val">${esc(c.headlineMetric.value)}</div>
        <div class="stat-label">${esc(c.headlineMetric.label)}</div>
        <span class="read">Read case study →</span>
      </div>
    </a>`).join(""));

  set("timeline", P.experience.map((e) => `
    <div class="tl-item">
      <div class="tl-dates">${esc(e.dates)}</div>
      <h4>${esc(e.role)}</h4>
      <div class="muted">${esc(e.org)}</div>
      <ul>${e.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
    </div>`).join(""));

  set("education", P.education.map((e) => `
    <div class="edu"><strong>${esc(e.degree)}</strong><div>${esc(e.school)} · <span class="muted">${esc(e.dates)}</span></div>${e.note ? `<div class="muted small">${esc(e.note)}</div>` : ""}</div>`).join(""));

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
  set("testimonials", (P.testimonials || []).map((t) => `
    <blockquote><p>“${esc(t.quote)}”${t.context ? ` <span class="muted">${esc(t.context)}</span>` : ""}</p><footer>— ${esc(t.name)}, <span class="muted">${esc(t.role)}</span></footer></blockquote>`).join(""));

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
  document.querySelectorAll(".section, .impact, .creds").forEach((el) => { el.classList.add("reveal"); io.observe(el); });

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
