# PM Portfolio

A fast, dependency-free portfolio for Product Managers. Plain HTML/CSS/JS, hosted free on GitHub Pages.

Live site: https://mdabdulsalman.github.io/salman-portfolio/

## Structure

```
index.html          Home: hero, credentials, impact numbers, case studies, experience, projects, about, contact
case-study.html     One template for every case study (case-study.html?id=<id>)
js/content.js       ← ALL your content lives here. Edit this file only.
js/main.js          Renders content into the pages
css/style.css       Styles (light/dark theme)
assets/             Put resume.pdf, photo.jpg and images here
```

## Editing

1. Open `js/content.js` and replace the sample content.
2. Drop `resume.pdf` (and optionally `photo.jpg`) into `assets/`.
3. To add a case study, copy an object in `caseStudies` and give it a new `id`.

Preview locally by opening `index.html` in a browser.

## Case study format

Each case study follows: TL;DR → Context → Problem → Discovery → Options considered → Decision → Metrics (with guardrail) → Results → What I'd do differently.

## Hosting on GitHub Pages

1. Create a repo named `<your-username>.github.io` (gives you `https://<your-username>.github.io`).
2. Push these files to the `main` branch.
3. Repo → Settings → Pages → Source: *Deploy from a branch* → `main` / root.
