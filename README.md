# IRB Consultant Limited — Website

Single-page marketing website for **I.R.B Consultant Limited**, a Hong Kong-registered consulting firm bridging software technology and financial advisory.

**Live:** [www.irbconsultant.com](https://www.irbconsultant.com)

---

## Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | React 18 | Component structure, zero bloat |
| Bundler | Vite 8 | Fast dev server, optimised build |
| Styles | Plain CSS (custom properties) | Full design token control, no framework overhead |
| Fonts | Saira — Google Fonts | Brand font |
| Hosting | GitHub Pages | Free, reliable, HTTPS via Let's Encrypt |
| CI/CD | GitHub Actions | Deploy on version tags (`v*`) |

No backend. No database. No external API dependencies.

---

## Local Development

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview production build locally
```

---

## Project Structure

```
├── .github/
│   └── workflows/deploy.yml     Build + deploy to GitHub Pages on `v*` tags
├── .planning/                   Brand specs & design materials (not deployed)
│   ├── IRB_WEBSITE_BUILD_SPEC.md
│   └── IRB_DESIGN_MATERIALS.md
├── public/
│   ├── logo.png                 iR.B lettermark (2000×2000px, white bg)
│   ├── CNAME                    Custom domain: www.irbconsultant.com
│   ├── robots.txt               Allows all crawlers including AI bots
│   ├── sitemap.xml              Single-URL sitemap for SEO
│   └── llms.txt                 Structured summary for LLM crawlers (llmstxt.org)
├── src/
│   ├── App.jsx                  Root: assembles sections + scroll-reveal observer
│   ├── main.jsx                 React entry point
│   ├── index.css                All design tokens + component styles
│   └── components/
│       ├── Nav.jsx              Sticky nav, scroll opacity, mobile hamburger
│       ├── Hero.jsx             Headline, subtext linking to the two services, CTA
│       ├── Services.jsx         Two service rows: Technology and Finance
│       ├── About.jsx            About paragraph on the founders
│       ├── Contact.jsx          Two contact cards (mailto + copy-to-clipboard)
│       ├── Footer.jsx           Copyright and Hong Kong registration line
│       └── ArrowIcon.jsx        Shared arrow icon for buttons
├── index.html                   HTML shell: meta, Open Graph, JSON-LD, Saira font
├── vite.config.js
└── package.json
```

---

## Site Sections

The page is a single scroll with a sticky nav (`Nav.jsx`) and these sections, in order:

| Section | Anchor | Content |
|---------|--------|---------|
| Hero | `#hero` | Headline "Expertise Driven by Real People.", short intro with links to the two services, and a "Get in Touch" button |
| Services | `#services` | "Our Services": a Technology row (`#service-technology`, Itay Ben Ner) and a Finance row (`#service-finance`, Reut Ben Ner), each with a description and an offer list |
| About | `#about` | "About Us": a paragraph on the two founders and how they use AI alongside human judgment |
| Contact | `#contact` | "Talk to the right person.": a card per founder with a mailto link, "Send Email" button, and copy-to-clipboard |
| Footer | n/a | Copyright and Hong Kong business registration line |

---

## Deployment

The site is hosted on GitHub Pages and deployed by [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). **Pushing to `main` does not deploy.** A deploy runs only when a tag matching `v*` is pushed.

The workflow installs dependencies (`npm ci`), runs `npm run build`, adds `.nojekyll`, uploads `dist/` as a Pages artifact, and deploys it with `actions/deploy-pages`.

### Releasing

1. Merge your changes to `main` through a pull request.
2. Update the version in `package.json` (and `package-lock.json`), for example with `npm version 1.2.0 --no-git-tag-version`, and commit it to `main`.
3. Tag that commit and push the tag:
   ```bash
   git checkout main && git pull
   git tag v1.2.0
   git push origin v1.2.0
   ```
4. Watch the **Deploy to GitHub Pages** run in the repo's **Actions** tab. When it succeeds the site is live at [www.irbconsultant.com](https://www.irbconsultant.com).

You can also release from GitHub without a terminal: open **Actions → Deploy to GitHub Pages → Run workflow**, keep branch `main`, and enter the version (for example `v1.1.1`). The workflow deploys the site and, only if the deploy succeeds, creates the tag and a GitHub release with generated notes. If the run is rejected, check **Settings → Environments → github-pages → Deployment branches and tags** and allow `main`.

To roll back, push a new tag on the last known good commit. Deploys run one at a time (`concurrency: pages`) and are never cancelled midway.

### GitHub Pages settings

In **Settings → Pages**, set **Source** to **GitHub Actions** (not a branch), set the custom domain to `www.irbconsultant.com`, and enable **Enforce HTTPS**. The custom domain is also kept in `public/CNAME`.

---

## Custom Domain: DNS via Squarespace

The primary host is `www.irbconsultant.com`; the apex `irbconsultant.com` redirects to it. In **Squarespace Domains → DNS Settings**:

| Type | Host | Value |
|------|------|-------|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | `irbconsultant.github.io` |

DNS propagation: 15 minutes to 48 hours.

---

## Brand

All design tokens live as CSS custom properties in [`src/index.css`](src/index.css).

| Token | Value | Role |
|-------|-------|------|
| `--color-charcoal` | `#252F3F` | Headings, text, dark backgrounds |
| `--color-sage` | `#6B9080` | Accents, links, hover states |
| `--color-sand` | `#C8B898` | Labels, muted text |
| `--color-offwhite` | `#F0EDE4` | Alternate backgrounds |
| Font | Saira (Google Fonts) | All typography |

Full brand guide: [`.planning/IRB_DESIGN_MATERIALS.md`](.planning/IRB_DESIGN_MATERIALS.md)

---

## Updating Content

| What | File | Where |
|------|------|-------|
| Service descriptions and offers | [`src/components/Services.jsx`](src/components/Services.jsx) | `services` array |
| About paragraph | [`src/components/About.jsx`](src/components/About.jsx) | `about-body` paragraph |
| Contact emails / names | [`src/components/Contact.jsx`](src/components/Contact.jsx) | `contacts` array |
| Hero headline | [`src/components/Hero.jsx`](src/components/Hero.jsx) | `hero-headline` h1 |
| Page meta / SEO | [`index.html`](index.html) | `<head>` section |
| Footer text | [`src/components/Footer.jsx`](src/components/Footer.jsx) | copyright and registration lines |
| LLM summary | [`public/llms.txt`](public/llms.txt) | Plain text |

---

## SEO & AI Search

- **`robots.txt`** — explicitly allows all crawlers including GPTBot, Claude-Web, PerplexityBot
- **`llms.txt`** — structured markdown per [llmstxt.org](https://llmstxt.org) for AI web crawlers
- **`sitemap.xml`** — single-URL sitemap for Google/Bing indexing
- **JSON-LD** in `index.html` — `ProfessionalService` schema with founders and contact points
- **Open Graph** — social preview tags for sharing

---

*I.R.B Consultant Limited · Hong Kong · Est. 2025*
