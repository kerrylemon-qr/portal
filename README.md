# PORTAL — QR experience (prototype)

Interactive companion site for **PORTAL**, a public sculpture by Kerry Lemon. People reach it by scanning the QR code on the sculpture.

This is a **review prototype**. It uses visual Direction A ("Gallery Label") from the Figma board. The design will change later, and the photos and some pages are placeholders.

## How it works

- A plain static site with no build step, hosted on GitHub Pages.
- **All content lives in [`content/portal.json`](content/portal.json).** The page engine ([`assets/app.js`](assets/app.js)) renders it. To change text or add a pathway or page, edit the JSON only.
- Routes use the URL hash: `#/` (landing), `#/index`, `#/p/<pathway>/<page>`, `#/credits`.
- Pathways can be visited in any order. Seen pages and pathways get a tick. This is stored only in the visitor's browser (localStorage); there are no accounts and no tracking.
- Layout is responsive. On desktop (≥960px) the pathway index stays visible on the left.
- Handwriting (Kerry's name and accent words) uses the Tori font, supplied as SVG outlines in `assets/tori/`. The font file itself is not included.

### Content blocks (in `portal.json`)

| type | fields | use |
|---|---|---|
| `text` | `text` | paragraph |
| `link` | `label`, `url` | external link (opens in a new tab) |
| `image` | `placeholder` | image slot (placeholder until photos arrive) |
| `placeholder` | `text` | whole section still to come |
| `note` | `text` | small side note |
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
- **The Back button says where it goes** (e.g. "Back to the index"). Page tabs say "page 1 of 2", and finished pathways say ", seen".
- **Colour is never the only cue**, and arrows, ticks and colour chips are hidden from screen readers (their meaning is in the text).
- External links say "(opens in a new tab)".
- The "You said, I changed" table keeps its row and column meaning when it turns into cards on phones.
- Motion is switched off for visitors who set "reduce motion" on their phone.
- Checked with axe-core (WCAG 2.2 AA): no issues on any screen at phone or desktop size (24 Oct 2026).

### Images waiting for real files and alt text
| Where | Image |
|---|---|
| Landing | Illustration of PORTAL by Sabrina |
| Ark Oval | Photos from the Ark Oval workshop |
| Associate artist | Photo of Jenny Camp |

## Run locally

```bash
python3 -m http.server 8743
```

Then open http://localhost:8743.

## Status

See [CHANGELOG.md](CHANGELOG.md). Every content or design change is logged there.
