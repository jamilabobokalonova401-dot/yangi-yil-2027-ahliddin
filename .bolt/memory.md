# Project memory

## Product intent & audience

- Festive New Year 2027 event/celebration site, trilingual (UZ/RU/EN with a language switcher). Audience appears Uzbek-speaking primarily.
- Purpose: promote a New Year celebration with ticket access, venue/showcase content, interactive activities, and community wishes.

## Brand personality & voice

- Festive, celebratory, editorial-clean rather than cluttered. Crimson + gold gift-box motif ("✨ YANGI YIL 2027 MUBORAK! ✨").
- Section titles in bold caps (e.g. "CHIPTA OLISH (PNG)"), playful but structured.

## Visual design & UX direction

- Flow (top to bottom): crimson gift-box preloader (exact 2.5s, two bouncing golden-red boxes → curtain reveal) → sticky minimal navbar (logo, links Asosiy/Maskanlar/Archa/Tilaklar/Muallif, music toggle, UZ/RU/EN switcher, "Chipta Olish" pill) → editorial hero with centered headline, framed live countdown to Jan 1 2027, page-wide crystalline snow, ticket-generation button → sticky-stacking 4-card showcase ("2027 Bayram Maskonlari & Kechalari", cards 01/04–04/04: Registon kechasi, Qorbobo ustaxonasi, Zomin archazorlari, Junior IT Academy) → tree-decorating studio with PNG export → teachers tribute (3 portraits) → WishesWall with heart likes persisted in browser → emerald author section (3 project links) → editorial footer with floating "Qorbobo" AI chat.
- Sticky-stacking scroll pattern for showcase cards; large rounded cards.
- Ticket generation produces downloadable golden VIP ticket PNG; TicketModal reads tier prices from translations file (not a data file).
- Deliberately removed (avoid reintroducing): about-carousel, 3-day schedule tabs, register banner, pricing cards section, testimonials/gallery, Santa letter section, extra navbar buttons (salyut, sandiq), WishesWall bonus button.
- Dead styles/code from old design should be cleaned when features change.

## Decisions, constraints & rationale

- Framework: Vite + React; typecheck + build used as validation gates before shipping.
- All user-facing copy lives in a translations file and must stay trilingual — new sections require entries in all three languages.
- Countdown target: January 1, 2027.
- Old data file deleted; tier prices moved into translations.
- Preloader fixed at 2.5s.
- Wishes/likes persist client-side in the browser (no backend auth).

## Open questions & assumptions

- Visual result unverified by assistant — user may report sections needing layout adjustments.
- Qorbobo AI chat appears static/floating; actual chat behavior/backend unknown.
- No explicit auth requirement confirmed; persistence is browser-local only.