# PORTAL — QR experience (prototype)

Interactive companion site for **PORTAL**, a public sculpture by Kerry Lemon. People reach it by scanning the QR code on the sculpture.

This is a **review prototype**. It uses visual Direction A ("Gallery Label") from the Figma board. The design will change later, and the photos and some pages are placeholders.

## How it works

- A plain static site with no build step, hosted on GitHub Pages.
- **All content lives in [`content/portal.json`](content/portal.json).** The page engine ([`assets/app.js`](assets/app.js)) renders it. To change text or add a pathway or page, edit the JSON only.
- Routes use the URL hash: `#/` (landing), `#/index` (main menu), `#/p/<pathway>/<page>`, `#/credits`. A picker pathway (Playful Plants) uses `#/p/<pathway>` for its picker page and `#/p/<pathway>/<item>/<page>` for each item's pages.
- **Navigation:** each pathway is a straight click-through path. Every page ends with **Next** (if there is a next page), **Back** (previous page; from the first page, the main menu) and **Home** (the main menu). Pages inside a picker item also get **Pick another plant**. No tabs, no "More to explore".
- **Picker pathways** (`"type": "picker"`): an `intro` page, then `items`, each with an `image` (shown as a button with the item's name under it) and its own `pages`.
- A pathway with `"hidden": true` is left out of the menu and can't be opened (From Drawing to Stone is hidden until its content arrives). Remove the flag to show it.
- Pathways can be visited in any order. Seen pages and pathways get a tick. This is stored only in the visitor's browser (localStorage); there are no accounts and no tracking.
- Layout is responsive. On desktop (≥960px) the pathway index stays visible on the left.
- Kerry's logo is `assets/img/kerry-lemon-logo.png` (transparent PNG made from `WEB logo.jpg`). Handwritten accent words use the Tori font, supplied as SVG outlines in `assets/tori/`. The font file itself is not included.
- **Images live in `assets/img/`** in this repo and are referenced from `portal.json`. Large illustrations are resized to 1600px wide (JPEG, quality 82) so they load quickly on phone data.

### Content blocks (in `portal.json`)

| type | fields | use |
|---|---|---|
| `text` | `text` | paragraph |
| `list` | `items`, `ordered` | numbered (or bulleted) list, e.g. game steps |
| `heading` | `text` | small heading inside a page (e.g. "Step 1") |
| `link` | `label`, `url` | external link (opens in a new tab) |
| `image` | `placeholder` | image slot (placeholder until photos arrive) |
| `placeholder` | `text` | content still to come (shown in red) |
| `note` | `text` | small side note |
| `profile` | `photo`, `badge` (image objects) | portrait over the hairline grid with a small badge overlapping its corner (About Kerry: profile photo + B Corp logo) |
| `table` | `columns`, `rows` | e.g. the "You said, I changed" log (stacks into cards on phones) |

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
- **Handwritten words** (Tori, in `assets/tori/`) are images, so each has alt text giving the same words.
- **Every screen has exactly one heading (h1).** When the screen changes, focus moves to that heading so the screen reader announces where you are.
- **The Back button says where it goes** (e.g. "Back to Public Art"); there is only one Back, at the bottom of each page. Page tabs say "page 1 of 2", and finished pathways say ", seen".
- **Colour is never the only cue**, and arrows, ticks and colour chips are hidden from screen readers (their meaning is in the text).
- External links say "(opens in a new tab)".
- The "You said, I changed" table keeps its row and column meaning when it turns into cards on phones.
- Motion is switched off for visitors who set "reduce motion" on their phone.
- Checked with axe-core (WCAG 2.2 AA): no issues on any screen at phone or desktop size (24 Oct 2026).

Pages have a `title` (the h1) and an optional `subheading`.

### Images waiting for real files and alt text
In: sculpture illustration (landing), signpost (main menu), rubbing illustration, B Corp logo, Kerry's logo. Alt text drafted by Claude, waiting for approval.

Still red placeholders, labelled with the expected file name (from the QR CONTENT doc): Kerry_profile.png, JennyCamp_profile.png, Schoolkids1.png, Schoolkids2.png, Angela_text1.png, Angela_text2.png, Dandelion/Blackberry/Daisy/Buttercup_illustration.png, DaisyPickingMotion.gif, Rubbing.png.

## Run locally

```bash
python3 -m http.server 8743
```

Then open http://localhost:8743.

## Status

See [CHANGELOG.md](CHANGELOG.md). Every content or design change is logged there.
