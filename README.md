# PORTAL — QR experience (prototype)

Interactive companion site for **PORTAL**, a public sculpture by Kerry Lemon. People reach it by scanning the QR code on the sculpture.

The design comes from the Figma file **Kerry Lemon QR — PORTAL** and is built on the shared **Kerry Lemon QR design system** (Figma library *Kerry Lemon QR — Design System*). Some images and pages are still placeholders.

## Design system

All styling comes from [`design-system/`](design-system/), the code version of the Figma library. Every Kerry Lemon QR uses it, so a change there carries across all the QRs. **[design-system/README.md](design-system/README.md) explains it**: tokens, text styles, every component and how its class maps to the Figma component, and how to theme a QR.

- `design-system/tokens.json` holds the tokens (Figma variables and text styles). `python3 design-system/build.py` turns it into `tokens.css` and draws the photo grids.
- `design-system/components.css` holds the components and page templates. Class names match the Figma component names (Button/Primary → `.button-primary`, Page nav → `.page-nav`, and so on).
- `assets/site.css` is PORTAL's theme. It only overrides semantic tokens (for example the photo-grid colour, teal).
- Work **Figma first, then code**: change the library in Figma and publish it, then update `design-system/` to match.

## How it works

- A plain static site with no build step, hosted on GitHub Pages.
- **All content lives in [`content/portal.json`](content/portal.json).** The page engine ([`assets/app.js`](assets/app.js)) renders it. To change text or add a pathway or page, edit the JSON only.
- Routes use the URL hash: `#/` (landing), `#/index` (main menu), `#/p/<pathway>/<page>`, `#/credits`. A picker pathway (Playful Plants) uses `#/p/<pathway>` for its picker page and `#/p/<pathway>/<item>/<page>` for each item's pages.
- **Navigation:** each pathway is a straight click-through path. Every page ends with **Next** (if there is a next page), **Back** (previous page; from the first page, the main menu) and **Home** (the main menu). Pages inside a picker item also get **Pick another plant**. No tabs, no "More to explore".
- **Picker pathways** (`"type": "picker"`): an `intro` page, then `items`, each with an `image` (shown as a button with the item's name under it) and its own `pages`.
- A pathway with `"hidden": true` is left out of the menu and can't be opened (From Drawing to Stone is hidden until its content arrives). Remove the flag to show it.
- Pathways can be visited in any order. Seen pages and pathways get a tick. This is stored only in the visitor's browser (localStorage); there are no accounts and no tracking.
- Layout is responsive. On desktop (≥960px) the pathway index (Side index) stays visible on the left of content pages, and images sit in their own column beside the text.
- Lone images sit on the teal Photo grid with a thin teal outline, on phones and desktop. Images are never cropped.
- Kerry's logo is `assets/img/kerry-lemon-logo.png` (transparent PNG made from `WEB logo.jpg`). Handwritten accent words use the Tori font, Tori Simpson's own handwriting font, served as a web font from `design-system/fonts/tori.woff2` (text style `text/handwriting`). Because they're real text, screen readers read them and they grow with the phone's text size.
- **Images live in `assets/img/`** in this repo and are referenced from `portal.json`. Large illustrations are resized to 1600px wide (JPEG, quality 82) so they load quickly on phone data.

### Content blocks (in `portal.json`)

| type | fields | use |
|---|---|---|
| `text` | `text` | paragraph (a line break in the text starts a new line) |
| `lead` | `text` | larger intro paragraph |
| `list` | `items`, `ordered` | numbered (or bulleted) list, e.g. game steps |
| `heading` | `text` | small heading inside a page (e.g. "Step 1") |
| `link` | `label`, `url` | external link (opens in a new tab) |
| `image` | `src`, `alt`, `caption`, `placeholder`, `grid`, `illustration`, `credit` | an image at its own shape (red placeholder until the file arrives). The first image on a page sits on the photo grid; `grid` (1–4) picks which grid pattern, so neighbouring pages differ. `"illustration": true` puts it on the taller grid that runs as long as the text, with `credit` (e.g. "Illustration: Sabrina Tian") under it once the real file is in |
| `photos` | `photos` (up to 4 × `src`, `alt`), `credit` | photo gallery scattered over the photo grid, with a credit (Ark Oval) |
| `placeholder` | `text` | content still to come (shown in red) |
| `note` | `text` | small side note |
| `profile` | `photo`, `badge` (image objects) | portrait over the photo grid with a small badge overlapping its corner (About Kerry: profile photo + B Corp logo) |
| `table` | `columns`, `rows` | e.g. the "You said, I changed" log (stays a two-column table on phones) |

## Accessibility (screen readers)

Blind and partially sighted visitors will use this with a screen reader (VoiceOver on iPhone, TalkBack on Android). Keep these rules whenever content or design changes:

- **Every image needs alt text.** Image blocks look like this:
  ```json
  { "type": "image", "src": "assets/img/ark-oval-1.jpg", "alt": "…", "caption": "…", "placeholder": "…" }
  ```
  - `src` stays `null` until the real image exists. The page then shows a placeholder, which screen readers announce as "Image coming soon: …".
  - When `src` is set, `alt` **must** be filled in. Missing alt text shows a warning in the browser console.
  - Use `"decorative": true` only for purely decorative images (screen readers skip them).
- **How to write alt text:** describe what matters in the image for this page, in 1–2 plain sentences. Don't start with "Image of" or "Photo of". Include any visible text, and name people only if they've agreed to be named. If the caption already says it, the alt text shouldn't repeat it word for word. Claude drafts alt text for each new image; Victoria/Kerry approve it.
- **Every screen has exactly one heading (h1).** When the screen changes, focus moves to that heading so the screen reader announces where you are.
- **The Back button says where it goes** (e.g. "Back to Public Art"); there is only one Back, at the bottom of each page. Page tabs say "page 1 of 2", and finished pathways say ", seen".
- **Colour is never the only cue**, and arrows and ticks are hidden from screen readers (their meaning is in the text). The photo grids are decorative and hidden too.
- External links say "(opens in a new tab)".
- Motion is switched off for visitors who set "reduce motion" on their phone.
- Checked with axe-core (WCAG 2.2 AA): no issues on any screen at phone or desktop size (29 Nov 2026, after the design-system rebuild).

Pages have a `title` (the h1) and an optional `subheading`.

### Images waiting for real files and alt text
In: sculpture illustration (landing), signpost (main menu), rubbing illustration, Kerry's and Jenny's photos, B Corp logo, Kerry's logo, the two Croydon Enclosure maps (Angela Vanegas) and four Ark Oval photos (Emma Brown). Alt text drafted by Claude, waiting for approval.

Still red placeholders, labelled with the expected file name (from the QR CONTENT doc): Dandelion/Blackberry/Daisy/Buttercup_illustration.png, DaisyPickingMotion.gif.

## Publishing

Pushing to `main` publishes the site with GitHub Pages (it takes about a minute). Browsers and GitHub's cache can keep old files for up to 10 minutes, so `index.html` loads the CSS and JS with a version number (`app.js?v=202611292032`). **Bump that number in `index.html` whenever a CSS or JS file changes**, so phones fetch the new files rather than mixing old and new.

## Run locally

```bash
python3 -m http.server 8743
```

Then open http://localhost:8743.

## Status

See [CHANGELOG.md](CHANGELOG.md). Every content or design change is logged there.
