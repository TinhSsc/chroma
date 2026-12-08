# Design Brief — Chroma

## 1. The product in one breath

| Field | Answer |
|---|---|
| What it is | A browser app to test website colors and fonts on sample web pages. |
| Who it is for | People building websites, on desktop browsers, in short repeated sessions. |
| The job they hire it for | When I choose a theme for a website, I want to see it on realistic pages instantly, so I can judge it before shipping. |
| Business goal for this piece of work | A finished, trustworthy personal tool; no commercial funnel. |
| Market & audience locale | Global web makers · English primary (international audience), Vietnamese secondary · desktop-first, phone still usable · Latin script. |
| Primary language | en — decided in spec/project.md; vi is a switcher target, not the default. |
| Platform(s) | Web app (Vite + React + TypeScript). |
| Expression register | R1 Utility — repeated professional use and a near-zero asset budget; loudness would fight the measured, instrument-like job. |
| Interaction depth | I3 Demonstrative — signature interaction: change a color or font, the sample page answers instantly in the preview frame. |
| Design language | Departure to be measured with shoot.py --profile on the next design run; until then the category language of professional color tools (dense, hairline, mono labels). |
| Mode | Standard |
| Surface type | Operate (tool), not marketing. |
| Scope of this engagement | Redesign/refine of an existing app; continuous no-slop review on UI changes. |

## 2. The memorable thing

A color bench: the spectrum bar on the left, the page it will live on filling the right.

## 3. Constraints (real ones)

- **Existing or preferred design system?** Yes — shadcn/ui on Tailwind v4 with CSS-variable tokens in frontend/src/index.css. Adopted; no second visual language.
- **Visual assets available:** None needed. Anchor is a colour field, not photography (see assets.md).
- **Brand assets that are fixed:** Sky accent for focus/selection and JetBrains Mono as UI font, both from spec/project.md.
- **Tech stack:** Vite + React + TypeScript + Tailwind CSS v4.
- **Accessibility target:** WCAG 2.2 AA. App text pairs measure AAA (see DESIGN.md); the sky accent is used for non-text focus indicators and theme-driven sample content whose contrast the app itself reports.
- **Localization:** en default, vi switcher, via src/i18n dictionaries.
- **Performance / device floor:** Desktop fills the viewport without page scrolling; phones scroll the page, preview keeps its own scroll area.
- **Legal / regulated content:** None.
- **Timeline & fidelity expected:** Production code, living design record.

## 4. Users

| Proto-persona | Context of use | Top 3 tasks | Top frustration today | What good feels like |
|---|---|---|---|---|
| Web maker (developer/designer) | Desktop browser, mid theme-selection work | Pick colors, try fonts, judge on a real page layout | Palette tools show swatches divorced from any page; system color dialogs hide the HEX field | The page answers instantly and the controls stay out of the way |

## 5. Competitive & reference landscape

| Product | What they do well (steal the principle, not the pixels) | Where they fail users | Visual cliché they share |
|---|---|---|---|
| Coolors | One-gesture palette generation | Palette never meets a real page | Pastel card rows |
| Adobe Color | Harmony rules made tangible | Theory divorced from the shipped page | Rainbow wheel chrome |
| Figma color styles | Color judged inside the canvas it will ship in | Requires opening a design project | Tool UI copied wholesale by clones |

**Category conventions we must respect:** paste a HEX code anywhere, eyedropper where supported, harmony rules by hue.
**Category conventions we will deliberately break, and why:** the palette divorced from a page — here the page is the primary surface and the palette is its instrument.

## 6. Brand attributes → visual consequences

| Attribute | Anti-attribute | Visual consequence |
|---|---|---|
| Precise | Decorative | Hairline dividers, measured contrast readouts, no glow or gradient surfaces |
| Calm | Loud | Neutral zinc surfaces, sky reserved for focus and selection, no entrance animation |
| Direct | Ceremonial | Icon-only controls where the icon is unambiguous, concise tooltips otherwise, live preview in one step |

## 7. Success criteria

- Design is done when every acceptance item in spec/project.md passes and lint/typecheck/test/build are green.
- Slop check: scripts/slop_lint.py on frontend/src grades A, with any remaining findings confirmed in writing in DESIGN.md.

## 8. Open questions & assumptions

| # | Question | Assumption if unanswered | Risk if wrong | Owner |
|---|---|---|---|---|
| 1 | Market fingerprint via shoot.py --profile | Category language of professional color tools until measured | Departures from the market go unrecorded | Developer, next design run |
| 2 | Screen-reader names beyond icon tooltips | aria-labels on icon buttons are sufficient for this tool | Keyboard/AT users get thinner labels | Developer, accessibility pass |
