# Design — The Day-Book

Recorded from the built system, not from intention. Source of truth:
`frontend/src/index.css` (tokens) and `frontend/src/components/ui/*`.
Rendered in full at `/style-guide`.

## The world

VEYRA is the ledger a business owner already keeps — the record of whether
things are working. The site is that book: a blue-green sheet ruled at a fixed
pitch, ink-blue feint rules against one red column rule, oxblood bookcloth
blocked in gold, buff thumb-cut tab dividers, and marbled endpaper for the
moments that carry weight.

This deliberately refuses the agency default — neutral hero, four icon cards, one
accent colour. Services are ledger entries, navigation is tab dividers, and the
primary action is gold blocked into cloth.

Seed key `73c9ffe5`. The direction contract is an HTML comment at the top of
`<body>` in `frontend/index.html` and survives the production build.

## Colour

Light, from the use scene: an owner mid-workday, often on a phone, often in
daylight. Strategy is **Committed** — saturated fields own whole regions (the
binding band, the footer, the endpaper), never scattered accents.

| Token | Value | Role |
|---|---|---|
| `paper` | `#DFE7DC` | The sheet. Page ground. |
| `paper-bright` | `#EDF2EA` | Raised leaf, inputs, cards. |
| `paper-edge` | `#C3D0C0` | Hairline keylines. |
| `ink` | `#1C2A21` | Headings, body. 11.8:1 on paper. |
| `ink-soft` | `#4C5A50` | Body on sheet. 5.8:1. |
| `ink-mute` | `#55635A` | Captions, folio figures. 5.0:1. |
| `inkblue` | `#26456E` | Rules, links, focus. 7.7:1. |
| `inkblue-soft` | `#3B5C88` | Link hover. |
| `rule` | `#A8BCCB` | Feint ruling. Decorative only. |
| `rule-red` | `#B4543F` | **Rules only.** 3.9:1 — never text. |
| `red-ink` | `#9C4230` | Errors, red labels. 5.1:1. |
| `cloth` | `#6B2029` | Bookcloth binding. |
| `cloth-deep` | `#4A171D` | Pressed cloth, marbled base. |
| `gold` | `#C9A227` | Blocking. 4.7:1 on cloth. |
| `gold-pale` | `#E7D3A8` | Text and focus ring on cloth. 7.7:1. |
| `buff` | `#E9DDC2` | Tab divider stock. |

Every pair above is verified. `rule-red` and `rule` are the only colours that may
not carry text.

## Lettering

- `font-display` — **Zilla Slab**, the blocked spine lettering. Headings only.
- `font-sans` — **Archivo Variable**, the hand that writes the entries. Body, UI.
- `font-caption` — **Archivo Narrow**, ruled column captions. The only place
  tracked uppercase appears.

Self-hosted via `@fontsource`, imported from `src/main.jsx` — **not** from
`index.css`. Tailwind v4 inlines `@import`ed package CSS, after which the
packages' relative `url(./files/*.woff2)` resolve against `src/` and 404 at
runtime. Importing from JS lets Vite resolve and fingerprint them.

Scale: `display` (max 5.25rem) · `h1` · `h2` · `h3` · `h4` · `body-lg` · `body` ·
`small` · `caption`. Figures use `font-variant-numeric: tabular-nums` via the
`.tabular` class so columns line up.

## Rhythm and measure

The feint rule pitch is the baseline unit: `--spacing-rule: 2.375rem` (38px).

- Sections: `section-sm` 5rem · `section` 7rem · `section-lg` 9.5rem
- Stacks: `stack-sm` 1.25rem · `stack` 2.75rem · `stack-lg` 4.5rem
- Ledger: `folio` 5.5rem (folio column) · `gutter` 2.6rem
- Containers: `narrow` 40rem · `content` 68rem · `wide` 82rem

`Section` applies the rhythm by default, so no page can end up cramped. More
space above a heading than below it.

## Components

- **`Section`** — tones `sheet` (default) · `leaf` · `cloth` · `marbled`;
  spacing `sm` · `default` · `lg`; `ruled` draws the feint pitch. Unknown tone or
  spacing falls back rather than emitting `undefined`.
- **`Container`** — `narrow` · `content` · `wide`.
- **`Button`** — `primary` (gold blocked into cloth) · `secondary` (ruled onto
  the sheet) · `quiet` (ink with a rule under it) · `onCloth` (outlined, for use
  on cloth and marbled tones). Depth carries offset *and* blur.
- **`Card`** — a leaf tipped into the book. Static, or openable, in which case it
  lifts and blocks a gold rule across its head.
- **`Ledger` / `LedgerEntry` / `Tag`** — the structural alternative to a card
  grid. Ruled rows against a red double column rule, each with a folio number.
  Column template travels as `--ledger-cols` so the `.ledger-grid` media query
  can collapse it below 40rem; setting it inline would overflow a phone.
- **`Field` / `TextInput` / `TextArea` / `Select`** — lines you write on. Square
  corners; a ruled line meets the edge of the sheet, it doesn't curve into it.
  The bottom rule turns `red-ink` on error, and errors name the problem and fix.
- **`EmptyState`** — a blank ruled leaf. See "Evidence" below.
- **`Icon`** — authored SVG on a 24 grid at a single 1.75 stroke. No unicode or
  emoji stands in for an icon.
- **`Header`** — marbled binding band (the same combed texture as the page's
  closing CTA, not the flat `cloth` fill). Navigation is buff rounded-top tabs
  that lift on hover and block a gold rule beneath whichever tab matches the
  current page. Collapses to a menu below `md`.
- **`Footer`** — the back board: cloth, gold rule, blocked wordmark.
- **`BookPage` / Services flip-book** — the services ledger as an actual book:
  `react-pageflip` drives page-by-page turning (drag, swipe, or the prev/next
  controls), covers in `tone-marbled`, the fourteen service pages in the
  paper/ruled-sheet world with a folio number in the corner. This is the
  literal embodiment of "turning book pages" — scoped to the one place a
  fixed-size, paginated book viewer actually fits the content, rather than
  forced onto whole-site route navigation where every page has a different
  shape.
- **Photograph plates** — real photography, framed like a leaf tipped into the
  book: `rounded-leaf`, `border-paper-edge`, `shadow-lift`, a light
  `sepia(0.15) saturate(0.85)` wash so the image sits inside the paper/ink
  palette rather than reading as a raw stock photo. No gradient-to-transparent
  overlays. Never placed on `marbled` — that tone stays the one drenched,
  photo-free moment per page.
- **`PageBanner`** — a full-bleed photo hero, distinct from a Plate (always a
  framed inline image, never a backdrop). Used on Services, Our Work, About,
  Contact, and Book a Call — every page except Home, which keeps its own
  FIRST VIEWPORT hero. The same `sepia(0.15) saturate(0.85)` wash as Plates,
  plus a flat `cloth-deep` multiply tint — a uniform colour, not a gradient,
  so it honours the spirit of the no-gradient-overlay rule without literally
  being a Plate. Text on top switches to the on-cloth palette (`gold-pale`
  headings, `paper-bright/85` body) via `data-surface="cloth"`.

## Rules this system holds itself to

1. **No eyebrows or kickers above headings.** The heading carries its own weight.
   `components/ui/Eyebrow.jsx` still exists only so the not-yet-rebuilt pages
   resolve their imports; it is **not** part of this system and must not be used.
2. **No fabricated proof.** VEYRA has no client names, quotes, metrics, or case
   studies. Anything needing proof renders as a labelled `EmptyState`, never as
   invented content. `Testimonials` correctly renders nothing on an empty API
   response — that is the pattern.
3. **Marbling is combed, never concentric.** `repeating-radial-gradient` reads as
   digital moiré, not marble.
4. **Focus rings adapt to the surface.** Ink-blue on oxblood is 1.1:1; on `cloth`
   and `marbled` the ring switches to pale gold.
5. **Outcome, not mechanism.** Internal software and AI are described by what
   they save the owner, never by the technology.
6. Marbled endpaper appears at most once per page's **body content** — the
   Header's binding band and the Services book's covers separately carry the
   same combed texture as chrome/binding, and don't count against that limit
   (confirmed by the user, 2026-08-06).

## Known state

Every route is built in this world: Home, Services, Work (incl. `WorkDetail` and
`ProjectCard`), About, Contact, `NotFound`, and `BookCall`. Home's hero matches the
direction contract's FIRST VIEWPORT block (ruled sheet, folio number, large
tagline, gold-blocked primary action, framed photograph plate on wide
viewports). Services renders its fourteen entries as an actual flip-book
(`BookPage` + `react-pageflip`) rather than a static list — Home's own "Why
VEYRA" ledger and the `Ledger`/`LedgerEntry` components remain the system's
list device everywhere else. Each page's closing CTA is the one marbled
moment on that page. Home, About, and Contact each carry one photograph
plate; Services traded its plate for the flip-book itself as the page's one
visual centerpiece. The pre-rebuild state is preserved on the
`pre-rebuild-snapshot` branch.
