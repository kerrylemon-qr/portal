# Kerry Lemon QR design system (code)

This folder is the code version of the Figma library **Kerry Lemon QR — Design System** (Figma file `eJFeysbf4ZkrxJGfJFPW9w`). Every Kerry Lemon QR site uses it: PORTAL now, and the next QRs. The rule is **Figma first, then code**: change the library in Figma, publish it, then update this folder to match.

```
design-system/
  tokens.json        the tokens, copied from the Figma variables and text styles (source)
  build.py           turns tokens.json into tokens.css and draws the photo grids
  tokens.css         GENERATED: CSS custom properties + text-style classes
  components.css     the components and page templates
  grids/             GENERATED: Photo grid artwork (Blocks style), black SVGs used as masks
  icons/             the four icons (arrow right, arrow left, home, tick)
  fonts/tori.woff2   Tori, Tori Simpson's own handwriting font (made with Calligraphr; ours to use on the web)
```

A QR site loads three stylesheets in this order:

```html
<link rel="stylesheet" href="design-system/tokens.css">
<link rel="stylesheet" href="design-system/components.css">
<link rel="stylesheet" href="assets/site.css">   <!-- this QR's theme: token overrides only -->
```

## 1. Tokens

Tokens come in two layers, the same as in Figma.

| Layer | Figma collection | Example | CSS |
|---|---|---|---|
| **Primitives**: raw values. Components never use these directly. | Primitives | `colour/neutral/neutral-900` = #141414 | `--colour-neutral-neutral-900` |
| **Semantics**: what a value is *for*. Components only use these. | Semantics | `colour/text/primary` → neutral-900 | `--colour-text-primary: var(--colour-neutral-neutral-900)` |

The CSS name is the Figma **code syntax** (Figma: variable → Edit → Code syntax → Web). Slashes become dashes. Semantic dimensions drop their `dimensions/` group: `dimensions/spacing/lg` → `--spacing-lg`.

**Semantic tokens**

| Group | Tokens |
|---|---|
| Text colour | `--colour-text-primary` · `-secondary` · `-lead` · `-inverse` · `-placeholder` |
| Surfaces | `--colour-surface-page` · `-soft` · `-inverse` · `-placeholder` · `-grid` |
| Borders | `--colour-border-rule` · `-strong` · `-placeholder` · `-grid` |
| Accents (signpost colours) | `--colour-accent-teal` · `-navy` · `-pink` · `-lilac` |
| Spacing | `--spacing-3xs` 4 · `2xs` 6 · `xs` 8 · `sm` 10 · `md` 12 · `lg` 16 · `xl` 20 · `2xl` 24 · `3xl` 48 · `4xl` 80 |
| Layout | `--layout-page-margin-phone` 24 · `--layout-page-margin-desktop` 48 · `--layout-content-max-width` 720 · `--layout-sidebar-width` 340 |
| Size | `--size-button-height` 52 · `--size-logo-height` 22 (phones) · `--size-logo-height-desktop` 32 · `--size-portrait-badge` 92 |
| Shape | `--shape-line-width` 1 · `--shape-grid-line-width` 0.5 |

There are no corner-radius tokens: nothing in this system has rounded corners.

**Text styles.** Each Figma text style (for example `text/body/md`) becomes:
- a class: `class="text-body-md"`
- a set of properties that components use: `--text-body-md-family`, `-weight`, `-size`, `-line-height`, `-letter-spacing`, `-case`

| Style | Use |
|---|---|
| `display/lg`, `display/sm` | project title on the landing screen (desktop, phone) |
| `heading/page-lg`, `heading/page-sm` | page title, the h1 (desktop, phone) |
| `heading/side-title` | project title in the desktop side index |
| `heading/section`, `heading/block` | small capitals headings ("About the sculpture", "Step 1") |
| `body/md`, `body/lead`, `body/sm`, `body/table` | paragraphs, intros and subheadings, notes, table cells |
| `label/eyebrow`, `label/nav`, `label/row`, `label/side-row`, `label/table-head`, `label/credit-role`, `label/placeholder` | small capitals labels |
| `button/md`, `link/md`, `caption/sm` | buttons, text links, captions and photo credits |
| `handwriting` | Tori, Tori Simpson's handwriting font, loaded from `fonts/tori.woff2` by `components.css`. Used only for the four handwriting jobs (classes `hand-mark`, `hand-quote`, `hand-signoff`, `picker-card__name--hand`): progress marks ("done!"), other people's words, the artist's sign-off, and names on illustrated cards. Never for headings, buttons, body text or anything needed to get around. Handwritten text uses `colour/text/accent-teal` (#006f6e), because signpost teal is too light for text (2.5:1). It's real text, so no alt text is needed. It covers A–Z, a–z, 0–9 and common punctuation (no accented letters or @ # % + = *); anything else falls back to a system handwriting font. |

**Changing a token.** Change it in Figma → publish → update `tokens.json` → run `python3 design-system/build.py` → commit `tokens.json` and `tokens.css` together. Never edit `tokens.css` by hand.

## 2. Components

Class names match the Figma component names (kebab-case, with `__part` for the layers inside and `--variant` for variants).

| Figma component | Class | Notes |
|---|---|---|
| Icon/Arrow right, Arrow left, Home, Tick | `.icon` (inline SVG) | 16px, 1.6px stroke, sits on the text baseline. Always `aria-hidden`. |
| Top bar (Menu=Shown / Hidden, Size=Phone / Desktop) | `.top-bar`, `__logo`, `__menu` | Phones, plus the desktop landing screen and main menu. Hidden menu link = `hidden` attribute. |
| Side index, Side row (Default / Current / Seen) | `.side-index`, `.side-row` | Desktop content pages. Current = `aria-current="page"`. Seen = tick. |
| Eyebrow | `.eyebrow` | Pathway name above the title. No colour chips. |
| Page heading (Phone / Desktop) | `.page-heading`, `__count`, `__title`, `__subheading` | The title switches from page-sm to page-lg at 960px. |
| Button/Primary | `.button-primary` + `.button__content` | One per screen: Next, Pick another plant, Continue. |
| Button/Secondary (None / Back / Home) | `.button-secondary` | Outline, 52px high. |
| Page nav (Standard / Last page / Plant) | `.page-nav`, `__back-home` | Ends every content page. |
| Menu row (Default / Seen / Hover) | `.menu-row`, `__name`, `__status` | Main menu. Hover (mouse only): soft highlight running 12px past each side. |
| Resume card | `.resume-card` | "Pick up where you left off", at the top of the main menu's text column. |
| Text link | `.text-link` | External links; "(opens in a new tab)" is read out. |
| Note | `.note` | Small side note with a rule on the left. |
| Placeholder/Content | `.placeholder-content` | Red: content that hasn't arrived yet. |
| List item | `.list` > `.list-item` | Numbered steps. |
| Image (State=Image / Placeholder, Grid=None / Blocks) | `.image`, `.image__img`, `.image__placeholder`, `.image--framed`, `.image--inset` | Images keep their own shape and are never cropped. `--framed` = Grid=Blocks: inset by `spacing/2xl` with the Photo grid behind and a 1px outline in the grid colour. `--inset` lines a second image up under a framed one. |
| Photo grid (Style=Blocks; Size=Tall / Wide / Small / Landscape / Portrait top · middle · bottom; Pattern=1–4) | `.photo-grid .photo-grid--tall` … `--landscape`, `--landscape-2`, `-3`, `-4` | Uneven-edged grid behind photos. Drawn from `grids/*.svg` as a mask, so it takes `--photo-grid-colour`. Landscape (behind lone photos and maps) has 4 patterns with different ragged edges and hatch blocks, so neighbouring pages look different. Portrait (behind illustrations) is stacked from pieces: top, any number of middles, bottom (`.photo-grid-stack` > `.photo-grid-piece--top-1` …). |
| Illustration | `.illustration`, `__stack`, `__img` | A lone illustration on a Portrait grid, inset by `spacing/2xl` with the grid-colour outline. `app.js` adds middle pieces until the grid is about as long as the text beside it (desktop; one middle on phones). The credit ("Illustration: Sabrina Tian") sits under the grid. |
| Profile (Grid=Blocks) | `.profile`, `__portrait`, `__badge` | Portrait, B Corp badge on its corner, Small grid behind. |
| Photo gallery (layout A) | `.photo-gallery`, `__stage`, `__photo` | Up to 4 photos scattered over the grid (Tall on phones, Wide on desktop), credit underneath. Matches the Ark Oval screen. |
| Picker card (Default / Seen) | `.picker` > `.picker-card` | Illustration is the button; 2 columns on phones, 4 on desktop. |
| Table row (Header / Row) | `.table` | Two columns, stays a table on phones. |
| Credit item | `.credits` > `.credit-item` | Role and name. |

**Page templates** (the PORTAL screens in Figma): `.page` (main, a vertical stack with `spacing/lg` gaps), `.page-grid` (content page; with `--media` it becomes media 440 | heading + copy 512 on desktop; `--wide` for 900px pages like the Change Log), `.landing-grid`, `.menu-grid`. The desktop layout starts at **960px**.

## 3. Theming a QR

A QR site changes the look by overriding **semantic** tokens in its own `assets/site.css`, and nothing else. For example:

```css
:root {
  --photo-grid-colour: var(--colour-accent-navy);  /* grid and image outlines */
  --colour-text-primary: var(--colour-neutral-neutral-900);
}
```

If a QR needs something the system doesn't have, add it in Figma first (a new token, variant or component), then here, so every QR can use it.

## 4. Photo grids

`build.py` draws the Blocks grids (Tall, Wide, Small, the four Landscape patterns and the Portrait pieces) from the cell maps in `GRIDS` (40px cells, 1px lines shared where cells meet so every line is the same weight, hatched blocks with 45° lines every 8px), copied from the Photo grid component in Figma. They are black, and CSS colours them through a mask. If the grid changes in Figma, update `GRIDS` and run `build.py`. The Graph paper style is in Figma but not used on any screen yet, so it is not in code.

## 5. Known gaps (to tidy in Figma)

- A few spacings on the screens are not tokens yet: landing byline gap 2, About block gap 6 and top padding 14, picker gap 14, main-menu gap 20, page bottom padding 56. The code uses the matching primitives or values and marks them.
- `layout/content-max-width` (720) isn't used by the screens: desktop pages are 1000 (440 + 48 + 512), 640 or 900 wide.
