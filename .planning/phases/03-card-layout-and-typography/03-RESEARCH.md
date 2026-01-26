# Phase 3: Card Layout and Typography - Research

**Researched:** 2026-01-26
**Domain:** CSS layout (centered card over background), typography hierarchy, web fonts
**Confidence:** HIGH

## Summary

This phase restructures the page from floating text on diagonal stripes to a centered yellow sign-card over a striped background. The work is purely CSS/HTML -- no JavaScript changes. The existing codebase already uses the right foundational patterns (flexbox centering, repeating-linear-gradient stripes, Google Fonts stencil font, clamp() fluid typography) but needs structural HTML changes to create the card hierarchy and CSS reorganization to layer a yellow panel over the background.

The most critical finding is that the Google Font "Big Shoulders Stencil Display" used in v1 has been **renamed/merged** into "Big Shoulders Stencil" -- a unified variable font with `opsz` and `wght` axes. The old font name returns valid CSS today but is officially discontinued; the embed URL must be updated. Beyond that, the implementation is straightforward CSS card layout work with well-established patterns.

**Primary recommendation:** Update the font to "Big Shoulders Stencil" (unified variable font), restructure HTML into card/panel hierarchy, and use existing flexbox centering + repeating-linear-gradient patterns already in the codebase. No new libraries or tools needed.

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Big Shoulders Stencil (Google Fonts) | v4 (variable, opsz+wght) | Construction stencil display font | Already in use (as old "Display" variant); authentic stencil aesthetic; free; variable font with weight 100-900 |
| CSS Flexbox | Native | Center yellow panel over striped background | Already in codebase; simplest centering pattern for single card |
| CSS repeating-linear-gradient | Native | Diagonal stripe background | Already in codebase; stripe widths of 40px avoid sub-pixel jank |
| CSS clamp() | Native | Fluid responsive typography | Already in codebase; eliminates media queries for font sizing |
| CSS Custom Properties | Native | Design token management | Already in codebase; enables consistent color/spacing system |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Google Fonts CSS2 API | v2 | Variable font loading with axis specification | Font embed URL update (opsz,wght axes) |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Big Shoulders Stencil | Stencil Std, Allerta Stencil | Less authentic; Big Shoulders already in use and purpose-built |
| Flexbox centering | CSS Grid place-items:center | Grid is cleaner but Flexbox already works in codebase |
| repeating-linear-gradient | linear-gradient + background-size | Avoids sub-pixel jank but requires Pythagorean math for diagonal angles; not worth it at 40px stripe width |

**Installation:**
No installation needed -- pure CSS/HTML changes. Font loaded via Google Fonts CDN link tag.

## Architecture Patterns

### Recommended HTML Structure
```html
<body>
  <!-- Body has diagonal stripe background (existing) -->
  <main class="sign-panel">
    <!-- Yellow card panel, centered -->

    <section id="loading">...</section>

    <section id="content" class="hidden">
      <div class="number-card">
        <div class="day-count" id="day-count">0</div>
      </div>
      <div class="text-stack">
        <div class="label-days">DAYS</div>
        <div class="label-since">SINCE LAST</div>
        <div class="label-product">CLAUDE CODE RELEASE</div>
      </div>
      <div class="snark-message" id="snark-message"></div>
    </section>

    <section id="error" class="hidden">...</section>
  </main>
</body>
```

### Pattern 1: Centered Card Over Patterned Background
**What:** Body provides full-page striped background; `<main>` becomes the yellow panel card, centered with flexbox.
**When to use:** Single-card layouts where the card is the entire page content.
**Example:**
```css
/* Body = striped background + centering container */
body {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: repeating-linear-gradient(...); /* existing stripes */
  padding: 2rem;
}

/* Main = yellow sign panel */
.sign-panel {
  background-color: var(--color-sign-yellow);
  width: 100%;
  max-width: 520px;    /* ~40-50% viewport on desktop */
  padding: 2.5rem 2rem;
  text-align: center;
}
```

### Pattern 2: Nested Card for Number Display
**What:** White bordered rectangle inside the yellow panel containing just the day count number.
**When to use:** When a single value needs visual emphasis distinct from its container.
**Example:**
```css
.number-card {
  background-color: var(--color-cream);  /* off-white/cream */
  border: 3px solid var(--color-black);
  border-radius: 8px;                    /* rounded corners, contrasts sharp panel */
  padding: 1rem 2rem;
  display: inline-block;                 /* size to content */
  margin-bottom: 1rem;
}
```

### Pattern 3: Tight Text Stack with Descending Hierarchy
**What:** Three text lines stacked with minimal spacing, descending in size: DAYS > SINCE LAST > CLAUDE CODE RELEASE.
**When to use:** Multi-line labels that should read as a single visual unit.
**Example:**
```css
.text-stack {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;               /* tight stack -- control spacing via padding/margin */
  line-height: 1.1;     /* tight vertical rhythm */
}

.label-days {
  font-size: clamp(1.5rem, 4vw, 2.5rem);
  font-weight: 800;
}
.label-since {
  font-size: clamp(1rem, 2.5vw, 1.5rem);
  font-weight: 800;
}
.label-product {
  font-size: clamp(0.875rem, 2vw, 1.25rem);
  font-weight: 800;
}
```

### Anti-Patterns to Avoid
- **Using heading tags (h1/h2/h3) for visual hierarchy in a non-document context:** These are display labels on a sign, not document headings. Use divs/spans with classes. Screen readers will still get the content.
- **Setting fixed pixel font sizes:** The codebase already uses clamp() -- keep using it for all new text elements.
- **Removing existing snark tier CSS classes:** Phase 4 handles snark styling refinement. Keep the `.snark-tier-*` classes working even if their visual appearance changes slightly in the new layout.

## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Responsive font scaling | Media query breakpoints for every text element | `clamp(min, preferred, max)` | Already proven in codebase; single declaration per element |
| Centering | Absolute positioning + transform hacks | `display: flex; justify-content: center; align-items: center` | Already in codebase; cleanest approach for single card |
| Stripe background | SVG patterns or canvas | `repeating-linear-gradient()` | Already works perfectly; CSS-only, no extra files |
| Color tokens | Hardcoded hex values | CSS custom properties (already defined in :root) | Already established pattern; add new tokens to existing system |

**Key insight:** The v1 codebase already has the right foundational CSS patterns. This phase is a restructuring, not a technology change.

## Common Pitfalls

### Pitfall 1: Font Name Change Breaks Loading
**What goes wrong:** "Big Shoulders Stencil Display" was merged into "Big Shoulders Stencil" as a unified variable font. The old font name may stop resolving at any time since it's officially discontinued.
**Why it happens:** Google Fonts merged the Text and Display optical size variants into a single variable font with an `opsz` axis. The old separate family names were hidden/discontinued.
**How to avoid:** Update the font embed URL and CSS font-family references:
```html
<!-- OLD (deprecated): -->
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Stencil+Display:wght@400;800&display=swap" rel="stylesheet">

<!-- NEW (current): -->
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Stencil:opsz,wght@10..72,400;10..72,800&display=swap" rel="stylesheet">
```
```css
/* CSS font-family also changes: */
font-family: 'Big Shoulders Stencil', system-ui, sans-serif;
```
**Warning signs:** Font renders in fallback system font instead of stencil style.

### Pitfall 2: Yellow Panel Background Obscures Stripe Background
**What goes wrong:** If the yellow panel uses `width: 100%` without a `max-width`, the stripes behind it are completely hidden, defeating the "card over stripes" design.
**Why it happens:** On smaller viewports, a full-width panel covers the entire background.
**How to avoid:** Set a `max-width` on the yellow panel and ensure `body` has padding so stripes are always visible around the card.
**Warning signs:** On mobile, no striped background is visible at all.

### Pitfall 3: Day Count Number Color Override Conflict
**What goes wrong:** The JavaScript dynamically sets `elements.dayCount.style.color` inline. If CSS tries to set the number color, inline styles always win.
**Why it happens:** v1's `showContent()` function sets color directly on the element via JS. Phase 3 doesn't change JS, so this must be respected.
**How to avoid:** Don't fight the inline color style. The number card's background (off-white/cream) provides contrast against whatever inline color JS sets. Phase 4 will refine urgency colors.
**Warning signs:** Day count number always shows one color regardless of day count.

### Pitfall 4: HTML Structure Changes Break JavaScript getElementById
**What goes wrong:** Moving or renaming elements that JS references causes null pointer errors.
**Why it happens:** `script.js` uses `getElementById` for: `day-count`, `snark-message`, `error-message`, `loading`, `content`, `error`. These IDs and parent-child relationships must be preserved.
**How to avoid:** Keep all existing `id` attributes. New wrapper elements (`.sign-panel`, `.number-card`, `.text-stack`) are additions around existing elements, not replacements.
**Warning signs:** Console errors like "Cannot read property of null".

### Pitfall 5: Sub-pixel Stripe Rendering Jank
**What goes wrong:** `repeating-linear-gradient` can render stripes at inconsistent thicknesses due to sub-pixel rounding.
**Why it happens:** Browser rendering engines round fractional pixel values differently, causing visual artifacts especially with thin stripes.
**How to avoid:** Keep stripe widths at 40px (current value) or above. The existing 40px stripes are already in the safe zone. Do not reduce stripe width.
**Warning signs:** Some stripes appear thinner/lighter than others.

### Pitfall 6: Label Text Split Breaks Existing JS
**What goes wrong:** The current `.day-label` element contains "days since last release" as a single string. Splitting it into separate elements means the old `.day-label` class styling and any JS references must be accounted for.
**Why it happens:** The v1 HTML has `<div class="day-label">days since last release</div>` as one element. Phase 3 splits this into three separate elements.
**How to avoid:** Check that no JS references `.day-label` by class. (Verified: `script.js` does NOT reference `.day-label` -- it only uses IDs.) Safe to replace with new structure.
**Warning signs:** Text doesn't appear or appears unstyled.

## Code Examples

Verified patterns from the existing codebase and research:

### Google Font Embed (Updated Variable Font)
```html
<!-- Preconnect for performance -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<!-- Variable font with optical size + weight axes; load only weights 400 and 800 -->
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Stencil:opsz,wght@10..72,400;10..72,800&display=swap" rel="stylesheet">
```
Source: Verified via direct fetch of Google Fonts CSS2 API URL -- returns valid `@font-face` rules with `font-family: 'Big Shoulders Stencil'`.

### CSS Custom Properties (Extended)
```css
:root {
    /* Existing colors preserved */
    --color-black: #1a1a1a;
    --color-green: #22c55e;
    --color-yellow: #eab308;
    --color-red: #ef4444;
    --color-stripe-primary: #FFD700;
    --color-stripe-secondary: #1a1a1a;

    /* New tokens for Phase 3 */
    --color-sign-yellow: #FFD700;       /* Yellow panel background */
    --color-cream: #FAEBD7;             /* Number card off-white/cream (CSS named: antiquewhite) */
    --color-card-border: #1a1a1a;       /* Number card border */
}
```

### Cream/Off-White Color Options
| Name | Hex | Character |
|------|-----|-----------|
| Antique White | #FAEBD7 | Warm ivory, classic vintage feel, CSS named color |
| Vintage Cream | #EEE9C8 | Warmer, more yellowed, aged paper quality |
| Off White | #FAF9F6 | Barely tinted, very clean |

Recommendation: **#FAEBD7 (Antique White)** -- warm enough for vintage sign feel, available as CSS named color `antiquewhite`, good contrast against yellow panel and black text.

### Yellow Panel Centering
```css
body {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: repeating-linear-gradient(
        -45deg,
        var(--color-stripe-primary),
        var(--color-stripe-primary) 40px,
        var(--color-stripe-secondary) 40px,
        var(--color-stripe-secondary) 80px
    );
    padding: 2rem;
}

.sign-panel {
    background-color: var(--color-sign-yellow);
    width: 100%;
    max-width: 520px;
    padding: 2.5rem 2rem;
    text-align: center;
}
```

### Number Card with Deliberate Corner Contrast
```css
/* Yellow panel: sharp edges (0 border-radius) */
.sign-panel {
    border-radius: 0;    /* Sharp, industrial */
}

/* Number card: rounded corners (deliberate contrast) */
.number-card {
    background-color: var(--color-cream);
    border: 3px solid var(--color-card-border);
    border-radius: 8px;
    padding: 0.75rem 1.5rem;
    display: inline-block;
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Big Shoulders Stencil Display (separate font) | Big Shoulders Stencil (unified variable font with opsz axis) | 2024 (Google Fonts PR #9029) | Must update font embed URL and CSS font-family name |
| 100vh for full-page layouts | 100dvh with vh fallback | 2023 (Chrome 108+) | Not critical for this phase; current 100vh works fine for desktop centering; Phase 4 responsive work may consider |
| px-based font sizes | clamp() fluid typography | 2020+ | Already in codebase; continue using |
| Vendor-prefixed flexbox | Unprefixed flexbox | 2015+ | Already in codebase; no prefixes needed |

**Deprecated/outdated:**
- "Big Shoulders Stencil Display" font family name: Merged into "Big Shoulders Stencil" variable font. Still resolves today but officially discontinued and may stop working.

## Open Questions

1. **Exact optical size axis value for display use**
   - What we know: The `opsz` axis ranges from 10 to 72. "Display" sizes are typically larger optical sizes (used for headlines). "Text" sizes are smaller (used for body text).
   - What's unclear: The exact `opsz` value threshold between "text" and "display" behavior in this font.
   - Recommendation: Request the full range (`10..72`) and let the browser auto-select based on computed font-size. Alternatively, set `font-optical-sizing: auto` (the default) which handles this automatically. Not a blocker.

2. **Max-width value for yellow panel**
   - What we know: Context says ~40-50% of viewport, fluid with max cap. Claude's discretion.
   - What's unclear: Exact pixel value.
   - Recommendation: 520px max-width provides ~40-50% on standard 1080-1440px desktops while leaving stripe background visible. Can be fine-tuned visually during implementation.

## Sources

### Primary (HIGH confidence)
- Google Fonts CSS2 API (direct fetch) -- Verified "Big Shoulders Stencil" returns valid @font-face rules with font-family: 'Big Shoulders Stencil', weights 400 and 800
- Google Fonts CSS2 API "Big Shoulders Stencil Display" (direct fetch) -- Returned 404, confirming the old name is being phased out
- Existing codebase (`index.html`, `style.css`, `script.js`) -- Analyzed current patterns, JS DOM dependencies, and CSS architecture

### Secondary (MEDIUM confidence)
- [GitHub google/fonts PR #9029](https://github.com/google/fonts/pull/9029) -- Confirmed "Big Shoulders Stencil Text and Big Shoulders Stencil Display need to be hidden/discontinued"
- [CSS-Tricks: No-Jank CSS Stripes](https://css-tricks.com/no-jank-css-stripes/) -- Sub-pixel rendering issues with repeating-linear-gradient; 5px+ stripe widths safe
- [CSS-Tricks: Stripes in CSS](https://css-tricks.com/stripes-css/) -- Diagonal stripe patterns and alternatives
- [MDN: CSS Card Cookbook](https://developer.mozilla.org/en-US/docs/Web/CSS/How_to/Layout_cookbook/Card) -- Standard card layout patterns
- [web.dev: Viewport Units](https://web.dev/blog/viewport-units) -- dvh/svh/lvh units and 100vh mobile issues
- [Can I Use: Viewport Unit Variants](https://caniuse.com/viewport-unit-variants) -- 82/100 compatibility score for dvh units
- [color-name.com: Vintage Cream](https://www.color-name.com/vintage-cream.color) -- Off-white/cream color hex codes
- [htmlcolorcodes.com: Off White](https://htmlcolorcodes.com/colors/off-white/) -- Off-white color values

### Tertiary (LOW confidence)
- npm package note about "Big Shoulders Stencil Display" removal -- Unverified claim, but corroborated by 404 on Google Fonts specimen page and PR #9029

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH -- No new libraries; extending existing CSS/HTML patterns. Font rename verified via direct API fetch.
- Architecture: HIGH -- Standard CSS card-over-background pattern; HTML restructuring verified against JS DOM dependencies.
- Pitfalls: HIGH -- Font rename confirmed via multiple sources; JS DOM IDs verified by reading script.js; stripe jank documented by CSS-Tricks.

**Research date:** 2026-01-26
**Valid until:** 2026-02-26 (stable domain -- pure CSS, no fast-moving dependencies)
