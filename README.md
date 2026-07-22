# CosmicNET

A free, community-built Meshtastic network site for Alberta's foothills and mountains. Static HTML/CSS/JS — no build step, no framework, ready to push straight to GitHub Pages.

## File structure

```
cosmicnet/
├── index.html              ← all page content lives here, organized by <section id="...">
├── assets/
│   ├── css/styles.css      ← every color, font, and spacing value as a CSS variable at the top
│   ├── js/main.js          ← nav toggle, scroll reveal, tab/filter interactions
│   └── images/logo.svg     ← the logo — swap this file to rebrand
└── .github/workflows/      ← optional GitHub Actions deploy workflow
```

## Changing the logo

Replace `assets/images/logo.svg` with your own file (keep the same filename, or update the two `<img src="...">` references in `index.html` — one in the nav, one in the footer). SVG is recommended since it stays sharp at any size, but a `.png` works too.

## Changing colors / fonts

Open `assets/css/styles.css` and edit the `:root` block at the top:

```css
--color-deep-space:    #0B1F3A; /* primary */
--color-aurora-cyan:   #27D3FF; /* accent */
--color-alpine-green:  #2E8B57; /* secondary */
--color-sunrise-amber: #F6A623; /* highlight */
```

Every section pulls from these variables, so changing them here updates the whole site. Fonts (Space Grotesk, Inter, IBM Plex Mono) are loaded from Google Fonts in `index.html`'s `<head>` — swap the `<link>` tags and the `--font-*` variables together if you want different typefaces.

## Editing content

All copy lives directly in `index.html`, split into clearly labeled `<section>` blocks (Hero, Mission, Why CosmicNET, Search & Rescue, Privacy & Security, Coverage Map, Roadmap, Join, Downloads, Learn, Volunteer, Future Features, Footer). Find the section by its `id` (e.g. `id="sar"`) and edit the text in place — no templating engine involved.

The coverage map and network status numbers are illustrative placeholders (clearly marked with a caption). Wire them up to real data (e.g. a Leaflet map reading from a JSON feed of community-submitted nodes) when that backend is ready.

## Deploying to GitHub Pages

**Option A — plain branch deploy (simplest):**

1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under "Build and deployment," set **Source** to "Deploy from a branch," pick your default branch (e.g. `main`) and `/ (root)`.
4. Save — your site will be live at `https://<username>.github.io/<repo>/` within a minute or two.

**Option B — GitHub Actions (included):**

A ready-to-go workflow lives at `.github/workflows/deploy.yml`. It publishes `index.html` and `assets/` on every push to `main`. To use it: go to **Settings → Pages → Source** and choose "GitHub Actions" instead of a branch. No further setup needed.

## Notes for future development

- The site is a single page (`index.html`) with anchor-linked navigation, matching the long-scroll style of meshtastic.org. If content grows enough to warrant separate pages (e.g. a full `/learn/` section or `/downloads/`), the folder structure already anticipates that (see the suggested tech stack in the original project brief).
- No external JS frameworks are used — everything runs in `assets/js/main.js` with vanilla JavaScript, so it's easy to hand off or extend without a build pipeline.
- Reduced-motion preferences are respected site-wide (`prefers-reduced-motion`), and interactive elements are keyboard-focusable.
