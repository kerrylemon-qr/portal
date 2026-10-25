# Changelog

## 2026-10-24 — Screen reader accessibility (Notion ticket 4, "Make screenreader accessible")

- Images now have proper `src` / `alt` / `caption` / `placeholder` fields in `portal.json`. Real images need alt text (a console warning shows if it's missing); placeholders are announced as "Image coming soon: …".
- One heading (h1) per screen. PORTAL is now the landing screen's heading, and "Your index" the index's.
- On every screen change, focus moves to the new heading so screen readers announce the screen.
- The Back button announces its destination (e.g. "Back to the index"). The Index link is marked as the current page when you're on it.
- Spoken extras: page tabs say "page 1 of 2", finished pathways and pages say ", seen", the pathway name is introduced as "Pathway: …", and every external link (including credits) says "(opens in a new tab)".
- Navigation landmarks for the pathway lists. The Kerry Lemon logo link is announced as "Kerry Lemon's website".
- The "You said, I changed" table has a caption and keeps table semantics when it stacks into cards on phones; when it scrolls, it can be reached by keyboard.
- Text-content placeholders now read "Coming soon".
- Friendlier error message if the content can't load.
- Added an accessibility and alt-text guide to the README.
- Checked with axe-core (WCAG 2.2 AA plus best practice): 0 issues on all screens at phone and desktop size.

## 2026-10-10 — Back buttons and app-like navigation (change request 1)

- Added a Back button to every screen except the landing screen. It sits top-left in a fixed header (Back · Kerry Lemon · Index).
- Back retraces the visitor's own path. If they arrived directly (QR scan or shared link), it goes up a level instead: page → index → landing.
- Screens now slide in like an app: from the right going forward, from the left going back (turned off for people who prefer reduced motion).
- App feel: fixed blurred header, tap feedback on buttons and rows, no rubber-band overscroll, support for iPhone safe areas.
- Desktop: Back sits above the page content; the side index stays visible.

## 2026-10-10 — First prototype (Notion ticket 4, "Design example")

- Built the site structure: a static, content-driven site on GitHub Pages using Direction A ("Gallery Label") from the Figma board.
- Added content from the PORTAL content PDF: about the sculpture, QR intro, About Kerry, Ark Oval, Croydon Common, Made with Croydon, the "You said, I changed" log, Associate artist and Credits.
- Added placeholders (no content invented) for:
  - the sculpture illustration by Sabrina (waiting for design sign-off, expected October)
  - Ark Oval workshop photos
  - Jenny Camp photo
  - Playful plants (being designed by Tori and Harry)
  - How to do a rubbing (existing resource to be added)
  - From drawing to stone (school pack, January 2027)
- "You said, I changed" log marked as to be fully updated by January 2027.
- Project accent colour not set yet (still to be decided).
