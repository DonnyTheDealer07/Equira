# EQUIRA design system

The Breed Library combines the paper and moss surfaces with a compact editorial masthead, a photographic index, a neutral control rail and an inline comparison tray. Grid and list use the same card anatomy. At tablet and mobile widths, a native modal disclosure replaces the rail and returns focus on close. The shared visually hidden utility preserves labels for icon controls and grouped fields. [Breed Library patterns](BREED_DIRECTORY.md)

Moss & Moonlight pairs deep green, warm paper, and antique gold with editorial type and credited horse photography. Typography, image placement, and measured spacing establish hierarchy. Controls use readable foregrounds, visible boundaries, and deliberate focus states.

## Color

All palette values belong in [variables.css](../client/src/styles/variables.css). Use the semantic name in component styles so the role can be revised centrally.

| Color source | Value | Semantic use |
| --- | --- | --- |
| `--palette-moss` | `#15291F` | `--surface-brand` for the masthead, dark panels and primary actions |
| `--palette-forest` | `#354D3B` | `--surface-editorial`, `--text-link`, and default `--focus-ring` |
| `--palette-sage` | `#A6AE98` | `--border-on-dark` for outlined controls |
| `--palette-moonlight` | `#F2F0E6` | `--surface-soft` and `--text-inverse` |
| `--palette-gold` | `#B89B65` | `--accent` for featured actions and active details on dark surfaces |
| `--palette-paper` | `#FAF9F4` | `--surface-page` for the document, cards, forms, and reading areas |
| `--palette-ink` | `#202C24` | `--text-primary` |
| `--palette-muted` | `#59655B` | `--text-muted` for metadata, captions, and placeholders |
| `--palette-border` | `#D5D8CB` | `--border-subtle` for structural dividers and card outlines |
| `--palette-dark` | `#101D16` | `--surface-dark` for the footer, overlays, and accent button text |
| `--palette-light` | `#E9EBE1` | `--surface-muted` and `--text-inverse-muted` |
| `--palette-border-strong` | `#6B786B` | `--border-control` for inputs, selects, and control boundaries |
| `--palette-wheat` | `#E5D3AB` | `--text-inverse-accent` and `--focus-ring-inverse` |
| `--palette-gold-hover` | `#C8AE78` | `--accent-hover` |
| `--divider-on-dark` | `#F2F0E638` | Translucent divider |
| `--hover-on-dark` | `#F2F0E61A` | Dark-context hover fill |
| `--status-success-text` / `--status-success-surface` | `#24533D` / `#DCEBDD` | Available positive feedback |
| `--status-warning-text` / `--status-warning-surface` | `#684515` / `#F4E8CE` | Catalog warning and recovery notice |
| `--status-error-text` / `--status-error-surface` | `#8C3D34` / `#F5E6E2` | Error and unavailable panels |
| `--shadow-popover` | `#101D1626` | Restrained popover shadow color |

The proposed eleven foundation colors retain their supplied values. The stronger border gives fields a discernible boundary, and wheat provides a lighter accent and focus indicator on dark surfaces. The hover gold and status pairs extend the same palette. Overlays derive from the dark surface colors. Coat swatches and anatomy illustration colors retain their instructional meaning.

### Tested color combinations

| Pair | Contrast |
| --- | --- |
| Ink on paper | 13.77:1 |
| Muted text on paper / moonlight / light surface | 5.80:1 / 5.35:1 / 5.07:1 |
| Forest on moonlight | 8.08:1 |
| Moonlight on deep moss | 13.43:1 |
| Dark text on antique gold | 6.54:1 |
| Wheat on forest | 6.26:1 |
| Control border on paper / inset surface | 4.40:1 / 3.85:1 |
| Success / warning / error text on their respective surfaces | 7.13:1 / 7.05:1 / 6.11:1 |

Use muted text for fine print on light surfaces. Antique gold and soft sage on paper yield 2.52:1 and 2.18:1, so reserve those pairings for decoration. Use the default forest focus on light surfaces and inherited wheat focus inside dark sections. Check text, icons, and control boundaries against their adjacent colors. WCAG 2.2 AA targets 4.5:1 for normal text, 3:1 for large text, and 3:1 for applicable control boundaries. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum)

## Typography

The client bundles Cormorant Garamond with Georgia and serif fallbacks for display text and DM Sans with system-ui and sans-serif fallbacks for text and controls. Cormorant has 400, 500, 600 and 500 italic available. DM Sans has 400, 500, 600 and 700. Use semibold for display headings and controls, bold for eyebrows and cues, regular for running text, and medium for editorial emphasis.

| Role | Token and size | Line height |
| --- | --- | --- |
| Homepage display | `--type-display` · `clamp(3.25rem, 8.4vw, 8.5rem)` · mobile up to 6rem | .98 |
| H1 | `--type-h1` · `clamp(2.75rem, 6.5vw, 6.25rem)` | .98 |
| H2 | `--type-h2` · `clamp(2.125rem, 4.6vw, 4rem)` | 1.08 |
| H3 | `--type-h3` · `clamp(1.625rem, 2.7vw, 2.25rem)` | 1.08 |
| H4 | `--type-h4` · `clamp(1.3125rem, 1.9vw, 1.625rem)` | 1.08 |
| H5 / H6 | `--type-h5` / `--type-h6` · 1.125rem / 1rem | 1.08 |
| Body | `--type-body` · 1rem | 1.65 |
| Lead | `--type-lead` · `clamp(1.0625rem, 1.4vw, 1.25rem)` | Inherits body |
| Small / caption / eyebrow | `--type-small`, `--type-caption`, `--type-eyebrow` · .875rem / .8125rem / .75rem | 1.5 |
| Buttons and form controls | `--type-small` for buttons and `--type-body` for inputs | 1.25 |

Display and heading tracking are −.04em and −.025em. Uppercase eyebrow tracking is .13em. Use a semantic H1 per route and nested section headings. Let long breed names wrap. Article prose uses a maximum 72ch measure with readable metadata and underlined citations.

## Spacing and layout

| Token suffix | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16 | 20 | 24 | 32 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `--space-*` at default font size | 4px | 8px | 12px | 16px | 20px | 24px | 32px | 40px | 48px | 64px | 80px | 96px | 128px |
| rem | .25 | .5 | .75 | 1 | 1.25 | 1.5 | 2 | 2.5 | 3 | 4 | 5 | 6 | 8 |

`.wrap` uses the 78rem standard maximum and per-side gutters between 1rem and 5rem. `.wrap--wide` sets the 90rem maximum used by comparison. `--width-reading` sets the 72ch article measure. `.section` uses `clamp(3rem, 6.5vw, 6rem)` for vertical spacing. Panels use 16–24px padding and grids have 16–32px gaps. Layout breakpoints are 940px for navigation and grid adjustments, 720px for stacked editorial content, and 540px for narrow layouts.

Use a 1px border, 4px surface radius and 3px control radius. Circular shapes serve swatches and anatomy markers. Reserve the popover shadow for overlays that need depth separation.

The 80px desktop masthead and 64px compact masthead share `--site-header-height`, which follows the 940px navigation breakpoint. The document uses it with the top safe-area inset and a 16px gap when scrolling to a fragment. On mobile, the overlay uses dynamic viewport height and safe-area padding. The navigation disclosure and search use paper surfaces, and the mobile drawer uses deep moss.

## Reusable UI

| Pattern | Usage |
| --- | --- |
| Buttons | `.button-primary` leads, `.button-accent` provides a gold action on dark, `.button-secondary` supports quieter actions, and `.button-outline` retains the surrounding surface. Use `.button-text` for standalone text actions and `.text-link` in content. Icon buttons use `.button-icon` with a name. |
| Cards | Breed, learning, fact, comparison and editorial treatments share the padding and surface scale. Preserve title hierarchy, photo credits, and fallbacks. The card grid serves all discoveries and galleries. |
| Forms | Apply `.form-control` to native inputs and selects with a visible label. Use `.select-wrap` for a custom select arrow. Search and selection fields use 48px controls, strong borders, solid-color placeholder text, and the shared focus outline. |
| Feedback | `CatalogStatus.jsx` exports `Loading`, `Problem`, and `EmptyState`. Keep loading in a named status region, errors in an alert, and recovery actions in the matching panel. Use `.catalog-notice` for connection notices. |
| Headings and citations | Reuse `PageIntro`, `Eyebrow`, `.section-heading`, `Sources`, and `TopicSources`. Use underlines to distinguish links from adjacent text. |
| Photography | Card and gallery frames use 3:2, and wide editorial or comparison images use 5:3. Article frames use 3:1 and adjust to 2:1 at narrow widths. Hero images fill their editorial frames. `Photo` provides cover fit, saved focal points, native image dimensions, responsive candidates, and fallback. Keep alt text and `PhotoCredit` intact. |

The search form pairs the label, native control, and shared primary action.

~~~jsx
<form className="directory-search" onSubmit={onSubmit}>
  <label className="directory-search-label" htmlFor="breed-query">Search breeds by name</label>
  <Search size={20} aria-hidden="true" />
  <input className="form-control" id="breed-query" name="q" type="search" />
  <button className="button button-primary" type="submit">Search</button>
</form>
~~~

Use role tokens in a feature stylesheet when a new panel has distinct content.

~~~css
.reference-panel {
  color: var(--text-primary);
  background: var(--surface-soft);
  border: var(--border-width) solid var(--border-subtle);
  border-radius: var(--radius-surface);
  padding: var(--space-panel);
}
~~~

## Motion and accessibility

Quick changes use 160ms, standard transitions are 240ms, and photograph hover transforms use 360ms. Use `--ease-standard` for CSS transitions. Confine motion to color, opacity, border, and transforms. Keep GSAP scoped to its mounted page and dispose of its media contexts and ScrollTriggers. The reduced-motion preference suppresses sustained CSS and GSAP motion.

Navigation uses GSAP transitions of approximately 220–240ms with small vertical translation, opacity and a short stagger for navigation links. Reduced motion makes the overlays immediate. [Navigation guide](NAVIGATION.md)

The focus outline is 2px with a 3px offset. Main controls target at least 44px where practical. Dense SVG markers stay at least 24px and have parallel larger labelled controls. Pressed controls expose `aria-pressed` and use an additional line, weight, or inset indicator. Check keyboard entry, dismissal, focus return, reduced motion, label associations, and alternative text. Automated axe checks supplement these checks. [axe-core](https://www.deque.com/axe/axe-core/)

## Future phases

Retain the Phase 2 component boundaries and choose a color role, spacing token, and control variant before adding local styles. Keep tuning next to the component or page and preserve the explicit import order in `styles/main.css`. Compare changes at 320px, a tablet width, desktop, and wide desktop. Major page and navigation compositions have their own approved phases.
