# Changelog

All notable changes to the Shadowbox site (https://shadowbox.shklr.org/) are listed here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Dates are Brasília time (BRT).

## [Unreleased]

### Fixed
- Guestbook and Contact: the Google Forms are embedded on the page (`viewform?embedded=true`) so Google's own confirmation or rejection is visible. The previous native forms posted with `no-cors` and could thank the visitor after a silent rejection. An "Open in Google Forms" / "Abrir no Google Forms" link remains if third-party iframes are blocked.

## [1.15.0] - 2026-10-31

### Changed
- Home case felt: changed from navy to a charcoal-to-joint-purple gradient (#1f1f22 to #3b1f5a, top left to bottom right). The case and pop-up shadows are unchanged.
- Home case flags: a thin flat khaki outline keeps dark flag fields (the US canton, Brazil's blue, black bands) visible against the new felt.

## [1.14.1] - 2026-10-30

### Fixed
- Decorations: the JCSE identification badge is no longer drawn below the EXW pin in any view (Ribbons only, Medals and ribbons; mounted and unmounted). Joint command badges are worn during the assignment only (Navy Uniform Regulations 5101.3k). The ESWS pin stays above and the EXW pin below; the Logbook and Uniforms JCSE-tour plates keep the badge as historical.
- Good Conduct Medal wording: a silver star replaces five bronze stars, not five gold stars (How to read, and the award's device explanation).

## [1.14.0] - 2026-10-30

### Changed
- Travel Book: shows only the service record for now, the Commands and Field categories (Field: FOBs, camps, theater sites and exercises). Instruction, Bases, Port visits, Layovers, Stopovers and City stops are hidden from the page; their data stays in the repository.
- Home case flags: each flag keeps its country-name pop-up. Its button opens a visible Commands or Field entry in that country (United States and California: NCTS San Diego; Florida: NAS Jacksonville; North Carolina: FOB Patriot; Guam: Polaris Point; Australia: Shoalwater Bay; Iraq: FOB Sykes; Thailand: U-Tapao; Afghanistan: Camp Bastion), or the Travel Book page itself where the country has none. Brazil stays display-only.
- Settings → Legal: the non-endorsement notice names the Department of War ("Departamento de Guerra" in Portuguese) instead of the Department of Defense.

## [1.13.0] - 2026-10-30

### Added
- Settings: a "Legal" section ("Aviso legal" in Portuguese) at the bottom of the Settings modal, holding the non-endorsement notice (photos in uniform are from active service, 1997–2018, except retiree ceremony photos; the Chief portrait is AI-generated; personal views only, not endorsed by the U.S. Navy, the Department of Defense, or the U.S. Government), the notice on misuse of images or text, and the license line ("Text and photos: CC BY-NC-ND 4.0", linked; site code under the MIT License), in English and Portuguese. It scrolls within the modal on small phones.
- Footer: a short "© Sergio Schickler · CC BY-NC-ND 4.0" line (linked) to the right of Settings; on phones only "© Sergio Schickler", so the footer keeps its v1.12.2 height.
- Photos: rights metadata (EXIF/XMP) on 121 photos by category: Sergio's own shots © Sergio Schickler, CC BY-NC-ND 4.0; photos of him by friends marked personal collection, used with permission; the JCSE snow photos and the 1997 Recruit Training Command portrait marked as U.S. Government work; the Chief portrait marked AI-generated. Other metadata stripped; pixels unchanged.
- Repository: LICENSE (MIT, for the code) and LICENSE-CONTENT.md (texts, photos and graphics under CC BY-NC-ND 4.0).

### Fixed
- Chief portrait pop-up (Portuguese): the caption starts with "Suboficial." instead of the English "Chief petty officer."

## [1.12.2] - 2026-10-30

### Changed
- Chief Petty Officer portrait: the Home case pop-up now says it is an AI-generated studio-style portrait (he never sat for a formal studio photo in uniform; his real uniform photos are in the Gallery), in English and Portuguese, and its alt text in the pop-up and the Gallery says AI-generated. The image itself is unchanged.

## [1.12.1] - 2026-10-30

### Fixed
- Logbook in portrait: the split between the command card and the lower tabs sits 45px lower, so every ribbon row shows at rest on narrow phones, including the tallest racks (USS Frank Cable, JCSE) at about 500px wide, and the shorter racks fit on 390px-wide phones.

### Changed
- Photo captions: the tent photo is a training exercise with rubber training rifles; the 14 and 16 January 2009 ACU photos are pre-deployment training at Fort Bliss; the 23 September 2012 MultiCam photos are photo ops, the only day in uniform on that deployment.

## [1.12.0] - 2026-10-29

### Added
- Credentials page (EN /credentials/, PT /pt/credentials/): a recreation of the DD-214 and DD-214C with personal data obscured, shown as flat SVGs that open in the Gallery pop-up, plus a summary of key blocks copied from the form. Linked from the menu, footer pager, search and sitemap.

## [1.11.5] - 2026-10-29

### Fixed
- Decorations, Medals and ribbons: the ribbon-only rack and the medals share one scale, so a ribbon is as wide as a medal's suspension ribbon (both 1⅜ in), on wide screens and phones.

## [1.11.4] - 2026-10-29

### Changed
- Logbook on phones: when a command has two ranks, the Arrived and Transferred rank cards sit side by side, with the arrow and date on a small line above the second card.

## [1.11.3] - 2026-10-29

### Fixed
- Decorations, Medals and ribbons: no longer shows the full ribbon rack. It shows the ribbon-only awards rack on the left and the pins, medals and JCSE badge on the right on wide screens, stacked on narrow screens.

## [1.11.2] - 2026-10-29

### Fixed
- On phones in portrait, the Home case no longer reserves a full screen height, so the footer is in view.

## [1.11.1] - 2026-10-28

### Fixed
- Home case pop-ups without a page button (Brazil, Canada, Ireland) keep the previous and next arrows in the same spot as the pop-ups that have one.
- US flag: the star field now follows the official proportions relative to the hoist (union width 0.76 of the hoist, star size and spacing per spec), with the official Old Glory red and blue.

## [1.11.0] - 2026-10-28

### Changed
- Home case: both portraits now open the Gallery (their pop-up button reads "Open Gallery"); the brass plaques still open the Biography.
- Home case flags no longer jump straight to the Travel Book. Each flag opens the standard case item pop-up, the same one used by the portraits, plaques and cards, with the flag and the country name. The 15 flags with a Travel Book entry get an "Open Travel Book" button to that entry; Brazil, Canada and Ireland show the same pop-up with no page button.
- Flags join the pop-up's arrow order (after the pen; United States first, then A–Z), and each flag pop-up has its own address (?item=case:flag-<country>).

## [1.10.0] - 2026-10-28

### Changed
- Home case: new default layout from Sergio's sketch, in landscape and portrait (no query parameter needed). Docs column on the left, top to bottom with even gaps: ID card, Liberty card, 2M card, USO card, passport, memorandum. Portraits and plaques on the right, crests on the top line and flags along the bottom.
- Pen moved beside the shirt pocket, to the right of it.
- Flags: 18 national flags with no state flags, United States first, then A–Z, including Guam and Kurdistan.
- Help ("?") button moved inside the case at the bottom left (on the shirt above the hem in portrait).
- Smaller shirt pocket: flap point 55.3 mm, EXW badge 70 mm wide and 1/4 in below the flap, pocket button lowered to clear it.

### Added
- Each flag except Brazil links to its Travel Book entry (e.g. "Japan — Travel Book"). Canada and Ireland have no entry yet and are not linked.

### Fixed
- Case flag images now carry a content-hash version, so updated flags show up without a hard refresh.

## [1.9.1] - 2026-10-22

### Changed
- Portuguese Biography replaced with Sergio's new text: title "Suboficial (Chief) Sergio Schickler", "Marinha dos Estados Unidos, Reformado"; places and English terms in italics (new {{i}} marker); the 2011 redaction kept as in English.
- Biography header dates written out: "30 June 1997 – 28 February 2018" (PT "30 de junho de 1997 – 28 de fevereiro de 2018"). Short dates elsewhere unchanged.

## [1.9.0] - 2026-10-21

### Added
- Settings: Beard On/Off (PT "Barba: Ligada/Desligada"), default Off, saved with the other settings. On swaps the Chief Petty Officer portrait for the bearded photo sitewide: Home case, the portrait pop-up and the Gallery. Centered crop and resize only; captions and credits unchanged.

## [1.8.2] - 2026-10-21

### Changed
- Chief Petty Officer portrait on Home and in the Gallery replaced with a sharper photo from Sergio; centered crop and resize only. Captions and credits unchanged.

## [1.8.1] - 2026-10-21

### Changed
- New Chief Petty Officer portrait (Service Dress Blue) on Home, the Biography and the Gallery, from Sergio's photo; center-cropped and resized only. Captions and credits unchanged.

## [1.8.0] - 2026-10-21

### Changed
- Logbook: each pane opens on the first tab with content at that command, instead of fixed defaults. Upper/left: Rank & Awards, Admin, Photos. Phone lower pane: Crests, On Duty, Map, Decorations, Uniforms, Off Duty. Wide right pane: On Duty, Decorations, Uniforms, Off Duty. Empty tabs are still clickable; a tab picked by hand is kept across commands while it has content. Layout unchanged.

## [1.7.1] - 2026-10-21

### Changed
- Short dates everywhere except the Biography: DD-Mmm-YY / Mmm-YY with PT months (Decorations, Gallery dates and captions, Timeline, Admin, Uniforms, On Duty, Operations, command plates, Travel Book place details, pop-ups). Text dates such as "5 September 1997 to 21 January 1998" read "05-Sep-97 to 21-Jan-98" (PT "05-Set-97 a 21-Jan-98"). Notes in parentheses and history prose stay as written.
- Timeline header service span: 30-Jun-97 – 28-Feb-18.

## [1.7.0] - 2026-10-21

### Changed
- Travel Book and Logbook dates are short: DD-Mmm-YY for a full day (30-Jun-97, 05-Sep-97) and Mmm-YY for a month (Oct-08); a year alone stays as entered, ranges convert each side. PT months: Jan Fev Mar Abr Mai Jun Jul Ago Set Out Nov Dez.
- Logbook: command header spans, rank-step dates, school spans, NEC dates and the khakis note use the short form.

### Fixed
- PT site: text dates in the On Duty visits, Travel Book place details and Logbook command extras show Portuguese month names.

## [1.6.0] - 2026-10-21

### Added
- Real page addresses: `/`, `/bio/`, `/logbook/` and `/logbook/<command>/`, `/decorations/` and `/decorations/<award>/`, `/gallery/` and `/gallery/<photo>/` (`/gallery/<n>/` also works), `/timeline/`, `/uniforms/`, `/travel-book/`, `/on-duty/`, `/off-duty/`, `/admin/`, `/guestbook/`, `/contact/`; Portuguese under `/pt/...`. Any other open card rides in `?item=<kind>:<id>`; a Home case item in `?item=case:<id>`.
- Back / Forward step through pages, commands and opened items; a reload or a shared link restores the page, language and open item.
- One static HTML file per page and language (own title, description, canonical, og:* and hreflang), a 404.html that boots the app, and a sitemap with every page and its en / pt-BR / x-default alternates.
- Share sends the current page's address, including the open item.

### Changed
- Service worker: page loads go to the network first (each page's own HTML) and fall back to the cached app offline.
- The first-visit intro shows when Home is on screen, not over a deep link to another page.

## [1.5.0] - 2026-10-20

### Changed
- One UI system: selected is always a gold fill (chips, pills, icon toggles, sidebar tabs); folder tabs stay on the Logbook only.
- Filter chips: 36px pills inside a 44px tap area, one font size; every filter row starts with an All / Todos chip (new on the Gallery).
- Map zoom buttons are brass circles matching the close button.
- Clear selected state for the language flags (gold underline) and the current menu item (gold bar).
- Decorations: controls stack in a left column; Ribbons only shows one rack, Medals and ribbons shows the ribbon rack (with the ribbon-only block) beside the medal rack; stacked on narrow screens.
- Timeline overview: four evenly spaced columns.

### Fixed
- PT site: "Todos" on the On Duty and Off Duty filters, and Logbook dates in Portuguese (e.g. "5 de setembro de 1997").

### Removed
- Old overridden CSS layers for buttons and tabs, so styles stop drifting.

## [1.4.5] - 2026-10-20

### Fixed
- Home case: the v1.4.4 CPO portrait showed a corner of the flag instead of the full portrait; it now shows the full image.

## [1.4.4] - 2026-10-20

### Changed
- Home case: sharper, higher-detail CPO portrait (ribbons, pins and service stripes now legible).

## [1.4.3] - 2026-10-20

### Changed
- Home case ribbon rack: the ribbon weave shading shows in the pop-ups and on sharp (2x) desktop screens, and stays off on small racks.

## [1.4.2] - 2026-10-20

### Fixed
- Consistent fonts: no Georgia or Helvetica fallbacks, and no faux bold (weights capped at the loaded 600).
- Serif for names (command, rank, uniform and item names); sans for UI labels and map controls.

## [1.4.1] - 2026-10-20

### Fixed
- Dark theme: Logbook tiles and mannequin panels use dark card surfaces, with white photos inset and dimmed.

## [1.4.0] - 2026-10-20

### Changed
- Logbook: file-folder tabs replace the pill buttons; on phones the tabs sit in one sideways-scrolling row with soft edge fades.
- Logbook: in portrait the card/tabs split sits 5% higher, giving the lower panel more room.
- Logbook: cards fill each row.
- Logbook: Off Duty order is Motorcycles, Cars, Aircraft.
- Logbook: New PTU removed from JCSE.
- Logbook: section labels translated on the Portuguese site.

## [1.3.1] - 2026-10-20

### Changed
- Close buttons unified: every close is the same brass circle with one X icon (solid navy over photos).
- Close and fullscreen labels are translated on the Portuguese site.

### Fixed
- Dark mode: the intro card close button is now visible.

## [1.3.0] - 2026-10-20

### Changed
- Logbook: each command shows only the ribbons earned there, one ribbon per award. Awards without a recorded command are assigned by date, with one Good Conduct per 3 years.
- Logbook: warfare pins show only where earned (ESWS at Frank Cable, EXW at JCSE).

## [1.2.2] - 2026-10-19

### Fixed
- Removed the unused shirt preload that caused a "preloaded but not used" console warning.
- Light theme: award pop-up and photo panels now use light card backgrounds.
- Light theme opts out of browser forced auto-darkening (color-scheme: only light).

## [1.2.1] - 2026-10-19

### Changed
- Portuguese biography: first 8 paragraphs reworked, title Chefe / reformado; remaining paragraphs shown muted until reworked.

## [1.2.0] - 2026-10-19

### Added
- Uniforms sidebar now shows a photo grid of every Gallery photo of that uniform, opening in the lightbox; empty-state note in EN/PT.

## [1.1.1] - 2026-10-19

### Changed
- Home case felt gradient reversed: darker top-left, navy lower-right.

## [1.1.0] - 2026-10-19

### Added
- **BETA tag:** a small BETA tag next to the Shadowbox title replaces the Work in Progress ribbon.
- **Portuguese Timeline:** the Timeline is translated on the Portuguese site.
- **M1126 Stryker card:** a new tan M1126 Stryker equipment card on EODMU 5's On Duty tab.

### Changed
- **M113 and M60 cards:** color photos on both cards.
- **M113 photo caption:** now reads "M113, Tal Afar, Iraq".

### Fixed
- **Phones held sideways, full case:** taps on items work again in fullscreen (only Close responded before).
- **Phones held sideways, Home intro:** the intro sits below the header instead of being cut off.
- **Phone Timeline:** no more mid-word breaks or headings running off the edges.

## [1.0.2] - 2026-10-19

### Changed
- **Home case pen:** a new vector drawing of the pen in every layout.
- **Home case (upright screens):** the pen is turned to point the other way.

## [1.0.1] - 2026-10-19

### Changed
- **Home case (wide):** the ID, pink 2M, Liberty and passport column moved right to sit midway between the shirt and the portraits.

## [1.0.0] - 2026-10-19

The live site as of October 19, 2026.

### Added
- **Logbook Photos tab:** a new Photos tab next to Admin shows every Gallery photo tied to that command.
- **Work in Progress ribbon:** a black-and-yellow caution-tape ribbon in the top-left corner of every page.
- **New equipment card art:** new pictures for the AN/CYZ-10, TACLANE KG-175, KL-43, KOI-18, KY-99A, KYK-13, AN/PRC-148 and STE cards.

### Changed
- **New uniform plates:** Sergio's updated uniform plate art.
- **Ribbon racks:** a 1-pixel gap between ribbons on the racks the site builds itself (command rows and the drawn Decorations rack). The Logbook's loose ribbons are unchanged.
- **Home case:** the pen sits left of the pocket, the collar point lies over the awards, several cards were lowered and the crests were made smaller.
- **Home layouts from Sergio's sketches:** new arrangements for wide screens, phones and upright tablets. On upright screens the shirt is about two buttons shorter, and the rank devices line up on even guides beside the crests.
- **Gallery tags:** several photos were reassigned to the right command (including EODMU 5, JCSE, NH Jacksonville and SERCC). The chief portrait is labeled as an AI-generated composite.
- **Photo #66 (dress blues at a memorial wall):** now SERCC, located in Jacksonville, FL, and undated because the camera date was probably wrong.
- **Coveralls photo:** now SERCC instead of USS Frank Cable.
- **Off Duty:** the Yamaha XT225 also shows under Talofofo, and the Outlander's hood was restored in its cut-out.
- **Timeline (portrait):** Events moved toward the right edge, with labels to the right of the bullets and the four lanes evenly spaced.
- **Decorations:** the medals are mounted at true scale with the regulation 50% overlap, and devices are centered on the visible ribbon.
- **Logbook tab buttons:** their outlines and highlight rings are no longer cut off at the edges.

### Removed
- **Stock aircraft pictures:** the C-5, C-9, C-130 and C-17 pictures are out of the Gallery and the Logbook Photos tabs. They still appear on their equipment cards.
- **Old photo credits:** the new equipment card art and the four aircraft pictures are uncredited, so their old museum and photo credits were removed.

## Earlier

Changes before October 19, 2026 are recorded in the project's git history on GitHub:
https://github.com/sergioSHKLR/shadowbox/commits/main
