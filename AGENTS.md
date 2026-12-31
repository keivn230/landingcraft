# Working in this project

This is an Astro site edited visually with [sitereal](https://sitereal.app).
The pages, components and stylesheets are ordinary files; `site.sitereal`
holds what the visual editor needs (page trees, design system, settings), and
the site never reads it.

- **Prefer sitereal's MCP tools when they are connected** (`sitereal_*`):
  a write through them updates the visual editor and every file that depends
  on it, and the user sees it on the canvas.
- **Editing a file directly is fine.** Pages, components (styles and script
  included), layouts, popups, HTML snippets, the stylesheets sitereal writes,
  the variables in `framework.css` and a collection's entries
  are read back into the visual editor, and a file you formatted keeps its
  formatting when the editor changes it. **A new `.astro` file under
  `src/pages/` becomes a page**: one shaped like the others is an ordinary
  page, anything else stays its own file, with nothing put around it. A
  collection keeps each entry as `src/content/<slug>/*.md` (`.mdx` where it
  holds a component), declared in `src/content.config.ts`: write a new one to
  add an entry. A layout in `src/layouts/` is the whole document, its head
  `src/components/BaseHead.astro`; keep its three slots (the page, `head`,
  `body-end`). A line sitereal derives
  from a setting — a site-wide head prop, a frontmatter line it generates —
  is not read back into the project, but your file keeps it. sitereal
  never writes over a file edited outside it: a change from the editor is
  merged into your edit, and where both changed one line yours stands.
  Deleting a page's file deletes the page. Say which files you edited.
- **Do not put rules into `src/styles/generated/framework.css`** (the design
  system's output): a rule written there is moved into `global.css`. Put CSS
  in your own stylesheet instead; the design system is changed in the app.
- Never edit `site.sitereal` by hand.

## This project's own rules (landingcraft)

The house rules above come from sitereal; these are settled on top of them.
The full manual is the skill `.claude/skills/sitereal-site-standards/SKILL.md`.

- **The canvas is the source of truth.** Change pages, components, templates,
  popups, styles, collections and settings through the `sitereal_*` MCP tools.
  Never edit `site.sitereal` or the generated files under `src/pages`,
  `src/components`, `src/layouts`, `src/styles/generated` by hand. Files that
  are hand-written (`src/components/BaseHead.astro`, `src/data/*.ts`,
  `src/styles/starwind.css`, `functions/`, `public/scripts/`) may be edited,
  but must stay in line with the canvas.
- **Style**: use sitereal's default design system tokens as they are — no
  legacy `:root` overrides, no literal colours / sizes / spacing; keep the
  canvas CSS lint at 0 warnings.
- **Canvas-native pages only**: no `astro-code` nodes. Data reaches components
  through page `frontmatter` derived constants (`homeModels`,
  `certificateItems`, `introGroups`, `relatedProductItems`, …); header/footer
  menus loop the sitereal data sources `application-menu` and `product-menu`.
- **One layout**: `Base` (`applyTo: { all: true }`) owns header, footer,
  `<main>` and the popup mount; `/404` inherits it. The `inquiry-modal` popup
  (`showOn: all`) is injected by the engine — never mount it in a page.
- **Anchor ids**: components with an "Anchor id" prop (`certificates`, `faq`,
  `company-intro`, `related-products`, `video-block`, `company-advantages`,
  `company-advantages-compact`) must always receive a page-unique BEM slug,
  or the page renders `<section id="">`.
- **Weight is 400 / 700** (user-requested): `headingWeight: 700`,
  `buttons.tokens.font-weight: 700`, plus three BEM rules overriding part
  defaults — `.site-header__link`, `.inquiry-modal__field-label`,
  `.contact-form__field label`.
- **Legal & SEO**: `site.legal.privacy = "privacy-policy"`; title/description
  overrides in `src/data/old-meta.ts` (title ≤ 60, description ≤ 160); JSON-LD
  in `src/data/old-jsonld.ts` / `seo.ts` / `BaseHead.astro`; `/thank-you` is
  intentionally `noindex`. Do not rewrite the privacy policy's hosting wording
  without the owner's decision.
- **Fonts**: Inter 400/700 installed through sitereal (`site.fonts`,
  `@font-face` emitted in `framework.css`, files in `public/fonts/inter/`);
  preload via the `Link` rule in `site.headers`. Do not add
  `src/styles/fonts.css`.
- **Content**: four `files` collections (`blog`, `product`, `products`,
  `application`) with entries in `src/entries/<collection>/*.json`. This
  project has no database and no SCF fields.
- **Forms** post to `/api/inquiry` (`functions/api/inquiry.js`, Resend);
  delivery is configured in `sitereal_forms` only.
- **Hosting**: Cloudflare Workers (`wrangler.jsonc`; `force-trailing-slash` is
  deliberate); response headers come from `site.headers` → `public/_headers`,
  old WordPress redirects from `public/_redirects`.
- **Publishing is the owner's**: commit and push in the app. Do not `git push`,
  install or upgrade packages, or switch Node yourself.
- **Audit before calling it done**: `sitereal_build_check({ run: true })`,
  `sitereal_review` (target 100 / 100 / 100), `sitereal_deploy_check`,
  `sitereal_consent_scan`, and the read-only scripts in
  `D:/workbuddy AI/stiereal/_scan/` (`audit_spec.js`, `audit_full.js`,
  `check_links.js`, `check_a11y.js`, `check_css_usage.js`, `verify_seo.js`).
  Do not run link checks while a build is rewriting `.sitereal/check-dist`;
  clear build caches when finished (keep `.sitereal/{base,base-for,ours-for}`
  and `history.index` — they are engine state, not caches).
