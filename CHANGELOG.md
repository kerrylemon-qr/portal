# Changelog


## 2026-12-13 — Playful Plants: bigger cropped pictures on desktop

- Desktop plant pages now show one cropped picture per plant (new files kl-pp-<plant>-desktop.jpg, from Sabrina's -2 versions) in a wider picture column (560 | 440, new class `.page-grid--media-wide`, set with `"wideMedia": true` on the page), so the words in the pictures are easier to read. They replace the scene + drawing collage on desktop.
- Phones keep their own pictures (kl-pp-<plant>.jpg), unchanged.
- Alt text drafted for the four new pictures, for Tori/Kerry to approve.
- Removed the unused desktop scene and drawing files.
## 2026-12-13 — Plant page collages

- Desktop plant pages: the game scene full width, the plant drawing above or below it in a different place on each page (Dandelion below right, Blackberry above left, Daisy below centre, Buttercup above right; Dandelion and Daisy larger), on the full-length grid.

## 2026-12-13 — Lighter plant buttons, no illustration credit lines

- Plant names on the buttons are 22px (new token font-size/2-5xl, between 16 and 28).
- No "Illustration: Sabrina Tian" line under the illustrations (saves space on phones). Sabrina stays on the Credits screen.

## 2026-12-13 — Figma comments

- Desktop illustrations: grids stop a little short of the text (always past the pictures).
- Plant drawings line up with the right edge of the scene.
- Phones: 24px between an illustration (and its credit) and the text.

## 2026-12-13 — Shorter phone scroll, plant pages on desktop, system tidy

- Phones: illustrations sit on a Landscape grid that hugs the picture (about 180px shorter per page). Kerry's and Jenny's portraits are at most 280 wide. The Ark Oval gallery is packed tighter on the Small grid (same photo sizes).
- Main menu: shorter intro (from the QR CONTENT doc). On desktop the title now sits in the text column, like every other page.
- No Menu link in the top bar (Home is on every page).
- B Corp badge outlined in the grid colour instead of black.
- Ark Oval desktop: the gallery's grid stops at the media column, so the gap to the text matches other pages.
- Plant pages on desktop: Sabrina's scene without the corner plant, with the plant drawing below it at 45% of the scene's width, on the same grid, which runs the full length behind both. The drawing is trimmed of white margin so it shows whole. Phones keep the single full scene. Daisy GIF placeholder removed.
- Change Log table: the last row has a line underneath, so the column lines don't stop short.
- Typo fixes from the doc (jewellery, Pierce, friend's, in between, Credits intro).
- Design system: every remaining raw value is now a token (icon size, focus width, list number width, page widths and bottom space, breakpoint, motion distances, portrait size on phones). Handwriting in Figma uses one variable, `font-family/hand-text`. READMEs rewritten.

## 2026-12-13 — Handwriting on

- "done!" marks replace "Seen" on the menu, the side index and the plant buttons, which also show the plant names in handwriting. The marks are smaller than in the mockup.
- Quote slots below Kerry's introduction and on the Ark Oval page. They stay hidden until the real quotes arrive (preview them with ?preview).
- Kerry's sign-off line was dropped.

## 2026-12-13 — Playful Plants illustrations, accessibility audit, handwriting mockup

- Accessibility fixes from a full audit: the skip link no longer jumps back to the start screen. Kerry's logo, "Main menu", "Credits" and the credit links are bigger tap targets. On multi-page pathways the screen reader hears "page 2 of 2" with the heading. The two How to do a Rubbing pages have different tab titles. The dots in eyebrows are no longer read out.
- Handwriting mockup (off until approved; preview with ?handwriting): "done!" marks, quotes, Kerry's sign-off and handwritten plant names. New token colour/text/accent-teal.

- Sabrina Tian's illustrations are in: a scene on each plant game page (Dandelion, Blackberry, Daisy, Buttercup), and a plant drawing on each button on the Playful Plants picker. Alt text drafted for approval.

## 2026-12-02 — Handwriting taken off; resume card at the top

- "a new sculpture by" and "Pick up where you left off" are plain text now; the handwriting font isn't used on any screen for the moment (we tried short notes on the grids and took them out again).
- The "Pick up where you left off" card sits at the top of the main menu's text, and no longer repeats the pathway name when the page has the same title.

## 2026-11-30 — Kerry and Jenny photos

- Kerry's profile photo (with the B Corp badge) and Jenny Camp's photo replace the red placeholders, with alt text drafted for approval.

## 2026-11-29 — Illustrations on longer grids, credited to Sabrina Tian

- Lone illustrations (PORTAL sculpture, signpost, rubbing and the plant illustrations) sit on a taller grid that runs on below them, about as long as the text beside them on desktop. The grid is stacked from a top, repeating middle pieces and a bottom (Figma: Photo grid Size=Portrait top / middle / bottom, Pattern=1–4; new Illustration component).
- "Illustration: Sabrina Tian" under each illustration, and Sabrina added to the Credits page.
- Every grid line is now the same 1px weight (lines used to double up where cells met).

## 2026-11-29 — Hover highlight on the main menu

- Main menu rows get a soft highlight on hover with a mouse (Menu row State=Hover in Figma).

## 2026-11-29 — Landing grid, bigger desktop logo, safer updates

- The PORTAL illustration on the landing screen sits on the teal grid with a teal outline, like the other images.
- Four grid patterns for lone images (Photo grid, Size=Landscape, Pattern=1–4 in Figma), each page picks one (`grid` in `portal.json`) so neighbouring pages don't repeat the same grid.
- Kerry's logo is 32px tall on desktop (new token `size/logo-height-desktop`; Top bar has a Size=Desktop variant in Figma). Phones stay at 22px.
- `index.html` loads the CSS and JS with a version number, so phones never mix old cached files with new ones after an update (see README, Publishing).

## 2026-11-29 — Built on the Kerry Lemon QR design system

- New `design-system/` folder: the code version of the Figma library, shared by every Kerry Lemon QR. Tokens (`tokens.json` → `tokens.css`) use the same names as the Figma variables' code syntax; components use the Figma component names. Documented in `design-system/README.md`.
- The site now matches the PORTAL screens in Figma: no colour chips, no rounded corners, icons on the text baseline, page heading in the text column on desktop, black "Pick another plant" button on plant pages.
- Lone images sit on the teal Photo grid (Blocks) with a thin teal outline, on phones and desktop. On Daisy only the first image has the grid and the second lines up under it. Images keep their own shape.
- Kerry's profile sits on the teal grid.
- Ark Oval: the two placeholders are replaced by four of Emma Brown's photos scattered over the grid (new `photos` block), credited "Photos: Emma Brown".
- Croydon Enclosure and 1245 until Today: Angela's two maps are in, and both pages credit "Text and map images: Angela Vanegas, East Croydon Community Organisation."
- Daisy and Buttercup games: full text from the QR CONTENT doc (were placeholders). Blackberry bonus rule in full.
- `assets/site.css` is now just PORTAL's theme (photo-grid colour).
- Tori's handwriting font is now a real web font (`design-system/fonts/tori.woff2`), so "a new sculpture by" and "Pick up where you left off" are real text instead of SVG pictures (`assets/tori/` removed).
- Alt text edits from Tori: rubbing illustration ("…laid on a motif of a leafy stem…"), Kerry's logo ("Kerry Lemon's website. Click to visit."), B Corp badge ("Certified B Corporation Logo").

## 2026-11-29 — No duplicate menu on desktop

- The desktop side index is hidden on the landing screen and the main menu, so the pathway list never shows twice. Those screens show the top bar (Kerry's logo · Menu) instead; content pages keep the side index.
- The top-bar Menu link is hidden on the landing screen and the main menu (on the menu it pointed to itself). The logo stays centred.

## 2026-11-29 — Change Log: Stage column removed

- The Change Log table now has two columns, Community feedback and Project change, matching the QR CONTENT doc.
- On phones it now stays a proper two-column table (smaller text, a divider between the columns) instead of stacking into cards.

## 2026-11-29 — Synced with the updated QR CONTENT doc

- From Drawing to Stone is hidden for now (`"hidden": true` in `portal.json`); it comes back when the content arrives.
- Croydon Common page titles from the doc: "The Croydon Enclosure" and "1245 until Today". Angela's credit now only on the second page, as in the doc.
- Dandelion game ("What time is it?") and Blackberry game ("Sweet or Sour?") text added from the doc. New `list` block for numbered steps.
- Removed the "Sculpture Research" subheading from the Ark Oval and both Croydon Common pages (the pathway name already shows above the title).

## 2026-11-29 — First illustrations and Kerry's logo (Notion tickets 7 and 8)

- **Kerry's logo** replaces the handwritten "Kerry Lemon" in the phone top bar and the desktop side index (transparent PNG made from `WEB logo.jpg`; alt text "Kerry Lemon's website"). The landing byline is unchanged.
- **Illustrations stored in the repo** (`assets/img/`, resized for phones): PORTAL sculpture (landing), signpost (main menu), rubbing (both rubbing pages; decorative on page 2 so screen readers don't hear it twice), B Corp logo (About Kerry badge).
- Alt text drafted for each, waiting for Victoria/Kerry to approve.
- Still placeholders: Kerry profile photo, Jenny Camp photo, Ark Oval photos, the two Croydon maps, the four plant illustrations, the daisy animation.
- axe-core: 0 issues on all screens at phone and desktop size.

## 2026-11-29 — Content from the QR CONTENT doc + new navigation (Notion ticket 6, "Integrate content we already have")

- **One Back button:** the top-bar Back (from change request 1) is removed; the top bar is just Kerry Lemon · Menu on phones and is hidden on desktop (the side index is there). Back lives at the bottom of each page.
- **Navigation:** every pathway is now a straight click-through path. Each page ends with Next · Back · Home (main menu, with a house icon). Page tabs and "More to explore" removed.
- **Playful Plants** is a picker: an intro page with the four plant illustrations as buttons (name underneath), each leading to that plant's page(s), which end with "Pick another plant".
- **Main menu** (was "Your index") now has the intro text and a Signpost illustration slot. The top-bar link reads "Menu". The landing button reads "Continue to the Interactive Experience".
- "Pick up where you left off" restyled to match the other buttons (square, black outline, no colour bar).
- **Content** from the QR CONTENT doc: About Kerry Lemon (+ new Public Art page), About the Associate Artist, Sculpture Research (Ark Oval + Angela Vanegas's Croydon Common text over two pages, with map captions), Playful Plants, How to do a Rubbing (adapted from the BLUEY/WOAD text for PORTAL's plants; emoji removed because screen readers read them out), From Drawing to Stone (placeholder, Jan 2027), Made with Croydon (updated text) + Change Log (new Stage 3 row), Credits (Community Design Panel and Angela added).
- About Kerry: the profile photo sits over the hairline grid with the B Corp logo as a small badge on its corner (new `profile` block).
- Pages now have a subheading. New `heading` block. "Croyden" spelt "Croydon" throughout.
- **Placeholders are red**, labelled with the expected file name. Plant game instructions are placeholders.
- Checked with axe-core (WCAG 2.2 AA plus best practice): 0 issues on all screens at phone and desktop size.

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
