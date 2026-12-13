# Kerry Lemon QR design system (code)

The code version of the Figma library **Kerry Lemon QR — Design System** (file `eJFeysbf4ZkrxJGfJFPW9w`). Every Kerry Lemon QR site uses it: PORTAL now, and the next QRs.

**Rules**
1. **Figma first, then code.** Change the library in Figma, publish it, then update this folder to match.
2. **Everything comes from the system.** Every colour, size, space, line and font in `components.css` is a token (`var(--…)`). A new value is added as a token in Figma and in `tokens.json` first. The only raw numbers left are proportions (aspect ratios and the percentage positions of photos in a layout), the screen-reader-only helper (`.sr`) and media queries, which can't read tokens (see §1).
3. **Components only use semantic tokens.** Primitives are the palette; semantics say what a value is for.

```
design-system/
  tokens.json        tokens copied from the Figma variables and text styles (the source)
  build.py           turns tokens.json into tokens.css and draws the photo grids
  tokens.css         GENERATED: CSS custom properties + text-style classes. Never edit by hand.
  components.css     the components and page templates
  grids/             GENERATED: Photo grid artwork (Blocks style), black SVGs used as masks
  icons/             the four icons (arrow right, arrow left, home, tick)
  fonts/tori.woff2   Tori, Tori Simpson's own handwriting font (made with Calligraphr; ours to use on the web)
```

A QR site loads three stylesheets, in this order:

```html
<link rel="stylesheet" href="design-system/tokens.css">
<link rel="stylesheet" href="design-system/components.css">
<link rel="stylesheet" href="assets/site.css">   <!-- this QR's theme: semantic token overrides only -->
```

**Changing a token:** change it in Figma → publish → update `tokens.json` → run `python3 design-system/build.py` → commit `tokens.json` and `tokens.css` together.

## 1. Tokens

| Layer | Figma collection | Example | CSS |
|---|---|---|---|
| **Primitives**: raw values, hidden from Figma's pickers | Primitives | `colour/neutral/neutral-900` = #141414 | `--colour-neutral-neutral-900` |
| **Semantics**: what a value is for | Semantics | `colour/text/primary` → neutral-900 | `--colour-text-primary` |

The CSS name is the Figma **code syntax** (variable → Edit → Code syntax → Web): slashes become dashes, and semantic dimensions drop `dimensions/` (`dimensions/spacing/lg` → `--spacing-lg`).

| Group | Semantic tokens |
|---|---|
| Text colour | `--colour-text-primary` · `-secondary` · `-lead` · `-inverse` · `-placeholder` · `-accent-teal` (#006f6e: teal dark enough for text, 6:1 on white; signpost teal is only 2.5:1) |
| Surfaces | `--colour-surface-page` · `-soft` · `-inverse` · `-placeholder` · `-grid` |
| Borders | `--colour-border-rule` · `-strong` · `-placeholder` · `-grid` |
| Accents (signpost colours) | `--colour-accent-teal` · `-navy` · `-pink` · `-lilac` |
| Spacing | `--spacing-3xs` 4 · `2xs` 6 · `xs` 8 · `sm` 10 · `md` 12 · `lg` 16 · `xl` 20 · `2xl` 24 · `3xl` 48 · `4xl` 80 |
| Layout | `--layout-page-margin-phone` 24 · `-page-margin-desktop` 48 · `-page-max-width` 1000 · `-landing-max-width` 1068 · `-text-max-width` 640 · `-wide-max-width` 900 · `-page-bottom` 56 · `-sidebar-width` 340 · `-content-max-width` 720 · `-breakpoint-desktop` 960 |
| Size | `--size-button-height` 52 · `-logo-height` 22 · `-logo-height-desktop` 32 · `-portrait-badge` 92 · `-icon` 16 · `-list-number` 22 · `-portrait-max-phone` 280 |
| Shape | `--shape-line-width` 1 · `-grid-line-width` 0.5 · `-focus-width` 3 |
| Motion | `--motion-slide-distance` 36 · `-rise-distance` 14 |
| Font family | `font-family/base` League Spartan · `font-family/handwriting` Tori · `font-family/hand-text` → handwriting (Figma, see §2) |

- There are no corner-radius tokens: nothing has rounded corners.
- **Breakpoints.** Desktop starts at `layout/breakpoint-desktop` (960). CSS media queries can't read tokens, so `components.css` writes 960px (and 959.98px) there. Change both together. One narrow-phone rule (`max-width: 380px`) hides the page name on the Next button.

## 2. Text styles

Each Figma text style becomes a class (`text/body/md` → `class="text-body-md"`) and a set of properties components use (`--text-body-md-family`, `-weight`, `-size`, `-line-height`, `-letter-spacing`, `-case`).

| Style | Use |
|---|---|
| `display/lg`, `display/sm` | project title on the landing screen (desktop, phone) |
| `heading/page-lg`, `heading/page-sm` | page title, the h1 (desktop, phone) |
| `heading/side-title` | project title in the desktop side index |
| `heading/section`, `heading/block` | small capitals headings ("About the sculpture", "Step 1") |
| `body/md`, `body/lead`, `body/sm`, `body/table` | paragraphs, intros and subheadings, notes, table cells |
| `label/eyebrow`, `label/nav`, `label/row`, `label/side-row`, `label/table-head`, `label/credit-role`, `label/placeholder` | small capitals labels |
| `button/md`, `link/md`, `caption/sm` | buttons, text links, captions and credits |
| `handwriting` | Tori (see below) |

### Handwriting (Tori)

Handwriting means **a person, not the system**. It is used for exactly three things:

| Use | Class | Size | Colour |
|---|---|---|---|
| Progress marks: "done!" on finished pathways and plants | `.hand-mark` | `font-size/2xl` | `colour/text/accent-teal` |
| Other people's words: quotes from pupils, neighbours, Kerry | `.hand-quote` | `font-size/2xl` | text colour |
| Names on illustrated cards (the plant buttons) | `.picker-card__name--hand` | `font-size/2-5xl` (22) | text colour |

- Never for headings, buttons, body text or anything someone needs to get around.
- It's real text, not images, so screen readers read it and no alt text is needed.
- Tori covers A–Z, a–z, 0–9 and common punctuation. It has no accented letters, no em dash and none of @ # % + = *.
- **In Figma**, every handwritten layer's font is bound to one variable, `font-family/hand-text`, which points at `font-family/handwriting` (Tori). Change that one value to switch every handwritten layer. Tori has to be installed on the computer viewing the file.

## 3. Components

Class names match the Figma component names: kebab-case, `__part` for layers inside, `--variant` for variants.

| Figma component | Class | Notes |
|---|---|---|
| Icon/Arrow right, Arrow left, Home, Tick | `.icon` (inline SVG) | `size/icon`, 1.6px stroke, sits on the text baseline. Always `aria-hidden`. |
| Top bar (Size=Phone / Desktop) | `.top-bar`, `__logo` | Phones, plus the desktop landing screen and main menu. The logo is centred. There's no Menu link: Home on every page does that job. |
| Side index, Side row (Default / Current / Seen) | `.side-index`, `.side-row` | Desktop content pages. Current = `aria-current="page"`. |
| Eyebrow | `.eyebrow` | Pathway name above the title. |
| Page heading (Phone / Desktop) | `.page-heading`, `__count`, `__title`, `__subheading` | Title is page-sm on phones, page-lg on desktop. |
| Button/Primary | `.button-primary` + `.button__content` | One per screen: Next, Pick another plant, Continue. |
| Button/Secondary (None / Back / Home) | `.button-secondary` | Outline, `size/button-height`. |
| Page nav (Standard / Last page / Plant) | `.page-nav`, `__back-home` | Ends every content page. |
| Menu row (Default / Seen / Hover) | `.menu-row`, `__name`, `__status` | Main menu. Hover (mouse only): soft highlight running `spacing/md` past each side. |
| Resume card | `.resume-card` | "Pick up where you left off", top of the main menu's text column. |
| Text link | `.text-link` | External links; "(opens in a new tab)" is read out. |
| Note | `.note` | Small side note with a rule on the left. |
| Placeholder/Content | `.placeholder-content` | Red: content that hasn't arrived yet. |
| List item | `.list` > `.list-item` | Numbered steps; number column `size/list-number`. |
| Image (State=Image / Placeholder, Grid=None / Blocks) | `.image`, `__img`, `__placeholder`, `--framed`, `--inset`, `--portrait` | Images keep their own shape and are **never cropped**. `--framed`: inset by `spacing/2xl` with the Photo grid behind and a 1px outline in the grid colour. `--inset`: a later image lined up under a framed one, with the same outline. `--portrait`: on phones a portrait photo is at most `size/portrait-max-phone` wide. |
| Photo grid (Style=Blocks; Size=Tall / Wide / Small / Landscape / Portrait top · middle · bottom; Pattern=1–4) | `.photo-grid--…`, `.photo-grid-stack` > `.photo-grid-piece--…` | Drawn from `grids/*.svg` as a mask, so it takes `--photo-grid-colour`. Landscape has 4 patterns so neighbouring pages differ. Portrait is stacked from pieces (top, any number of middles, bottom). |
| Illustration | `.illustration`, `__stack`, `__img`, `__phone-grid` | Desktop: a Portrait grid that `app.js` lengthens (more middle pieces) until it's a little shorter than the text beside it (but always past the pictures). Phones: a Landscape grid that hugs the picture, to keep the scroll short, then `spacing/2xl` to the text. A second picture can share the grid (`"under": true` in the JSON: the plant drawing with its game scene). With `"layout": "a"`–`"d"` they're scattered in the spirit of the Ark Oval gallery, but never overlapping: one above the other with a `spacing/lg` gap, each pushed to a different side on each plant page (`.illustration__body--collage`). The grid always runs past both. Illustrations carry no credit line (Sabrina Tian is on the Credits screen). |
| Profile (Grid=Blocks) | `.profile`, `__portrait`, `__badge` | Portrait with the B Corp badge on its corner, Small grid behind. The badge is outlined in the grid colour, like the photos. Phones: at most `size/portrait-max-phone` wide. |
| Photo gallery (layout A) | `.photo-gallery`, `__stage`, `__photo` | Up to 4 photos scattered over the grid. Phones: a compact layout on the Small grid. Desktop: the Wide grid, the whole collage scaled so the grid stays inside the media column. The credit goes underneath. |
| Picker card (Default / Seen) | `.picker` > `.picker-card` | The drawing is the button. 2 columns on phones, 4 on desktop. |
| Table row (Header / Row / Last) | `.table` | Two columns; stays a table on phones. Last = the bottom row, which also has a line underneath. |
| Credit item | `.credits` > `.credit-item` | Role and name. |
| Hand mark, Quote | `.hand-mark`, `.hand-quote`, `.hand--placeholder` | See §2. |

**Page templates** (the PORTAL screens): `.page`, `.page-grid` (with `--media`: media 440 | heading + copy 512 on desktop; `--wide` for 900-wide pages), `.landing-grid`, `.menu-grid` (desktop: illustration | title + text, like content pages).

**Showing a block at one size only:** `.only-phone` and `.only-desktop`, set from `"only"` in the content JSON. A hidden block is hidden from screen readers too. The plant pages use this: phones show one scene; desktop shows a scene and the plant drawing below it.

## 4. Theming a QR

A QR changes the look only by overriding **semantic** tokens in its own `assets/site.css`:

```css
:root {
  --photo-grid-colour: var(--colour-accent-navy);  /* grids, photo outlines, badge outline */
}
```

If a QR needs something the system doesn't have, add it in Figma first (a token, variant or component), then here, so every QR can use it.

## 5. Photo grids

`build.py` draws the Blocks grids from the cell maps in `GRIDS`, copied from the Photo grid component in Figma. They use 40px cells with 1px lines that are shared where cells meet, so every line is the same weight, and hatched blocks with 45° lines every 8px. They're black, and CSS colours them through a mask. If the grid changes in Figma, update `GRIDS` and run `build.py`. The Graph paper style is in Figma but not used yet, so it isn't in code.

## 6. Known gaps

- A few spacings use a primitive directly because the spacing scale has no step for them: landing byline gap (`dim-2`), About block top padding and picker gap (`dim-14`). They could become semantic tokens if they're reused.
- `layout/content-max-width` (720) isn't used by any screen.
