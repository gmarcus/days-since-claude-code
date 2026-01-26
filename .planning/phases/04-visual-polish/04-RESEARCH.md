# Phase 4: Visual Polish - Research

**Researched:** 2026-01-26
**Domain:** CSS visual polish -- handwritten font, urgency color coding, responsive fluid scaling, typography details
**Confidence:** HIGH

## Summary

This phase adds three finishing layers to the existing card layout: (1) snark message presentation with a handwritten font, curly quotation marks, and a visual separator, (2) urgency color coding on the day count number, and (3) responsive fluid scaling across all viewports. The work is CSS-only with one HTML change (adding a Google Font) and a minor JavaScript tweak (wrapping the snark text in curly quotes).

The most critical finding is that **the existing urgency colors (#22c55e green and #eab308 yellow) fail WCAG contrast against the cream (#FAEBD7) number card background**. Green gets a 1.95:1 ratio and yellow gets 1.64:1 -- both below the 3:1 minimum for large text. The colors must be darkened. Red (#ef4444) barely passes at 3.21:1 but should also be darkened for safety. Recommended replacements are provided with verified contrast ratios.

For the handwritten font, **Caveat** (by Pablo Impallari, Google Fonts) is the recommended choice. It is a variable font (weight 400-700), designed for both annotations and body text, and has a natural handwritten character that evokes "someone scribbled this on the sign." Since Caveat is inherently handwritten, do NOT apply `font-style: italic` -- the browser would synthesize a faux-italic slant that distorts the letterforms. Use the font's natural upright style with `font-weight: 700` for prominence.

**Primary recommendation:** Add Caveat font for snark messages, darken all three urgency colors for WCAG contrast on cream background, and use clamp() fluid scaling already established in the codebase -- no new CSS techniques needed.

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Caveat (Google Fonts) | Variable, wght 400-700 | Handwritten font for snark messages | Free, variable font, designed for annotations, natural handwritten feel, good Latin coverage |
| CSS clamp() | Native | Fluid responsive sizing | Already used throughout codebase; eliminates media query font-size jumps |
| CSS Custom Properties | Native | Design tokens for urgency colors | Already established in :root; extend with new darker urgency colors |
| Unicode curly quotes | Native | Typographically correct quotation marks | HTML entities or UTF-8 characters; no library needed |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Google Fonts CSS2 API | v2 | Variable font loading for Caveat | Add to existing font link tag |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Caveat | Permanent Marker | More "marker on wall" feel but only weight 400 (no bold); Caveat has variable weight 400-700 giving more control |
| Caveat | Patrick Hand | Clean handwriting but less personality; Caveat has more casual scribbled energy |
| Caveat | Indie Flower | More whimsical/doodly; Caveat is better for readability at smaller sizes |
| Curly quotes via HTML entities | CSS ::before/::after with content | CSS approach is cleaner but the snark text is set via JavaScript, so JS must add the quotes |

**Installation:**
No npm install needed. Add Caveat to the existing Google Fonts link tag:
```html
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Stencil:opsz,wght@10..72,400;10..72,800&family=Caveat:wght@400..700&family=Inter:wght@400;700;800;900&display=swap" rel="stylesheet">
```
This URL has been verified to return valid @font-face rules for all three font families (31 total rules).

## Architecture Patterns

### Pattern 1: Handwritten Snark with Visual Separator
**What:** The snark message sits at the bottom of the yellow panel in a handwritten font (Caveat), separated from the label text by a visual divider. Curly quotation marks wrap the message.
**When to use:** When a distinct personality element needs visual separation from structured content.

The separator should be a subtle horizontal line or dashed rule -- simple CSS border or HR element. Given the handwritten style, a thin dashed line feels natural (like a "tear here" mark on a construction notice).

```css
.snark-separator {
    border: none;
    border-top: 2px dashed var(--color-card-border);
    width: 60%;
    margin: 1.25rem auto;
    opacity: 0.4;
}

.snark-message {
    font-family: 'Caveat', cursive;
    font-weight: 700;
    font-style: normal;  /* DO NOT use italic -- Caveat has no italic; browser would synthesize faux-italic */
    font-size: clamp(1.25rem, 3vw + 0.5rem, 1.75rem);
    color: var(--color-black);
    line-height: 1.3;
}
```

### Pattern 2: Urgency Color Variables with Darker Accessible Values
**What:** CSS custom properties for urgency colors that pass WCAG AA contrast on cream background.
**When to use:** Any time the day count number color changes based on days elapsed.

```css
:root {
    /* Urgency colors -- darkened for WCAG AA contrast on cream #FAEBD7 */
    --color-urgency-green: #15803d;   /* 4.28:1 ratio -- PASS AA large text */
    --color-urgency-amber: #b45309;   /* 4.29:1 ratio -- PASS AA large text */
    --color-urgency-red: #dc2626;     /* 4.12:1 ratio -- PASS AA large text */
}
```

### Pattern 3: Curly Quotes via JavaScript
**What:** The snark message is set by JavaScript (`displaySnark` function). Curly quotation marks must be added in JS, not CSS, because the text content is dynamic.
**When to use:** When quote marks need to wrap dynamically-generated text.

The JavaScript `displaySnark` function currently sets `elements.snarkMessage.textContent = message;`. Change this to wrap in curly quotes:
```javascript
elements.snarkMessage.textContent = '\u201C' + message + '\u201D';
// Unicode: U+201C = left double curly quote, U+201D = right double curly quote
```

### Pattern 4: Fluid Scaling with clamp()
**What:** The codebase already uses clamp() extensively. Continue this pattern for all new sizing.
**When to use:** Every font-size, padding, and margin that should scale fluidly.

Best practice for accessible clamp(): combine `rem` (respects user zoom) with `vw` (responds to viewport). The `vw` component should be moderate to avoid breaking zoom.

```css
/* Pattern: clamp(min-rem, calc-with-vw, max-rem) */
font-size: clamp(1.25rem, 3vw + 0.5rem, 1.75rem);
/*         ^min at 320px  ^fluid middle   ^max cap */
```

### Anti-Patterns to Avoid
- **Applying font-style: italic to Caveat:** Caveat has no true italic variant. The browser will synthesize faux-italic by slanting the upright glyphs, producing distorted, condensed letterforms. Use `font-style: normal` with Caveat.
- **Using bright green/yellow for text on cream background:** Both #22c55e and #eab308 fail WCAG contrast on #FAEBD7. Always use the darkened urgency variables.
- **Adding font-synthesis: auto:** This allows the browser to synthesize fake italic/bold. Set `font-synthesis: none` on .snark-message to prevent accidental faux styles.
- **Using CSS ::before/::after for quotes when JS sets the text:** The snark text is set via `textContent` in JavaScript. CSS pseudo-elements could add quotes, but they won't be part of the accessible text content. Since JS already controls the text, add quotes in JS for consistency.
- **Hard media query breakpoints for font sizes:** The codebase uses clamp() for fluid scaling. Do not add new media queries for font-size changes; use clamp() instead.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Handwritten font appearance | CSS tricks (transforms, letter-spacing) to fake handwriting | Caveat from Google Fonts | Real handwritten font looks authentic; CSS tricks look artificial |
| Curly quotation marks | Straight quotes `"text"` | Unicode `\u201C` and `\u201D` | Typographically correct; professional appearance |
| Fluid responsive sizing | Multiple media queries with fixed px values | CSS clamp() with rem + vw | Already proven in codebase; single declaration per element |
| Color contrast checking | Eyeballing color accessibility | WCAG luminance formula / contrast checker tools | Human eyes cannot reliably judge contrast ratios; use math |
| Visual separator | Complex SVG or canvas separator | CSS border-top on HR element | Simple, performant, appropriate for the design |

**Key insight:** This phase is visual refinement, not new functionality. Every technique needed (clamp, custom properties, Google Fonts, CSS borders) is already in the codebase or is a trivial extension.

## Common Pitfalls

### Pitfall 1: Faux Italic on Handwritten Font
**What goes wrong:** Applying `font-style: italic` to Caveat produces ugly synthesized slanting because Caveat has no italic variant.
**Why it happens:** Browsers auto-synthesize italic by slanting glyphs when no true italic face exists. Handwritten fonts are already stylistically distinct, so the synthesis looks broken.
**How to avoid:** Use `font-style: normal` on all Caveat text. Add `font-synthesis: none` as a safety net.
**Warning signs:** Snark text appears slanted/compressed compared to the natural handwriting look.

### Pitfall 2: Urgency Colors Invisible on Cream Background
**What goes wrong:** The day count number in green (#22c55e) or yellow (#eab308) is nearly invisible against the cream (#FAEBD7) number card background.
**Why it happens:** Both colors have high luminance (0.41 and 0.50) close to cream's luminance (0.85). The contrast ratios are 1.95:1 and 1.64:1 -- far below the 3:1 minimum for large text.
**How to avoid:** Use darkened urgency colors: green #15803d (4.28:1), amber #b45309 (4.29:1), red #dc2626 (4.12:1). All pass WCAG AA for large text.
**Warning signs:** Day count number hard to read on cream background, especially in yellow tier.

### Pitfall 3: JavaScript Inline Styles Override CSS Custom Properties
**What goes wrong:** The `showContent()` function in script.js sets `elements.dayCount.style.color` as an inline style. CSS custom properties for urgency colors will be ignored because inline styles have highest specificity.
**Why it happens:** The v1 JavaScript directly sets inline color. CSS-only urgency color changes cannot override this.
**How to avoid:** Update the JavaScript `showContent()` function to use the new CSS custom property values: `'var(--color-urgency-green)'`, `'var(--color-urgency-amber)'`, `'var(--color-urgency-red)'`. Alternatively, set CSS classes instead of inline styles. Either approach requires a minor JS change.
**Warning signs:** Day count color doesn't change even though CSS variables are defined.

### Pitfall 4: Snark Font Too Small on Mobile
**What goes wrong:** The handwritten font becomes illegible on small screens because the clamp() minimum is set too low.
**Why it happens:** Handwritten fonts are generally less legible at small sizes than sans-serif fonts because of their irregular letterforms.
**How to avoid:** Set the clamp() minimum for Caveat at 1.125rem (18px) minimum. The current snark font-size minimum is 0.875rem (14px) which is too small for a handwritten font.
**Warning signs:** Snark text hard to read on phones.

### Pitfall 5: Curly Quotes Rendered as Boxes or Question Marks
**What goes wrong:** Unicode curly quotes display as empty boxes or replacement characters on some systems.
**Why it happens:** Missing UTF-8 charset declaration or font doesn't support the character.
**How to avoid:** The HTML already has `<meta charset="UTF-8">` (verified). Caveat and all major fonts support U+201C/U+201D. This is a non-issue for modern browsers but worth verifying.
**Warning signs:** Quote marks appear as rectangles around the snark text.

### Pitfall 6: Separator Line Breaks Visual Flow
**What goes wrong:** A full-width separator between the text stack and snark message creates too strong a visual break, making the snark feel disconnected.
**Why it happens:** Using `width: 100%` and/or too thick a line creates a hard boundary.
**How to avoid:** Limit separator width to ~60% and use a dashed/dotted style at reduced opacity. This creates a gentle transition rather than a hard break.
**Warning signs:** The sign card feels like two separate sections instead of one cohesive design.

## Code Examples

### Combined Google Fonts Link Tag (Verified)
```html
<!-- All three fonts in one request -- verified returns 31 valid @font-face rules -->
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Stencil:opsz,wght@10..72,400;10..72,800&family=Caveat:wght@400..700&family=Inter:wght@400;700;800;900&display=swap" rel="stylesheet">
```
Source: Direct fetch verification -- URL returns valid CSS with Big Shoulders Stencil (14 rules), Caveat (4 rules), Inter (4 rules).

### Urgency Color CSS Custom Properties
```css
:root {
    /* Original bright colors (kept for potential use elsewhere) */
    --color-green: #22c55e;
    --color-yellow: #eab308;
    --color-red: #ef4444;

    /* Darkened urgency colors for day count on cream background */
    /* All verified to pass WCAG AA for large text (3:1+) against #FAEBD7 */
    --color-urgency-green: #15803d;   /* 4.28:1 -- dark emerald green */
    --color-urgency-amber: #b45309;   /* 4.29:1 -- dark amber/burnt orange */
    --color-urgency-red: #dc2626;     /* 4.12:1 -- deep red */
}
```

### Urgency Color Contrast Ratios (Verified via WCAG Formula)
| Color | Hex | Luminance | Ratio vs #FAEBD7 | WCAG AA Large (3:1) |
|-------|-----|-----------|-------------------|---------------------|
| Current green | #22c55e | 0.4108 | 1.95:1 | FAIL |
| Current yellow | #eab308 | 0.4975 | 1.64:1 | FAIL |
| Current red | #ef4444 | 0.2290 | 3.21:1 | PASS (barely) |
| **Recommended green** | **#15803d** | 0.1593 | **4.28:1** | **PASS** |
| **Recommended amber** | **#b45309** | 0.1591 | **4.29:1** | **PASS** |
| **Recommended red** | **#dc2626** | 0.1674 | **4.12:1** | **PASS** |

Note: The day count font size ranges from clamp(4rem, 12vw + 1rem, 8rem) = 64px to 128px. WCAG defines "large text" as 24px+, so the 3:1 ratio standard applies (not 4.5:1).

### Snark Message Styling
```css
.snark-message {
    font-family: 'Caveat', cursive;
    font-weight: 700;
    font-style: normal;
    font-synthesis: none;       /* Prevent browser-synthesized italic/bold */
    font-size: clamp(1.25rem, 3vw + 0.5rem, 1.75rem);
    color: var(--color-black);
    line-height: 1.3;
    letter-spacing: normal;     /* Reset -- handwritten fonts need natural spacing */
    text-transform: none;       /* Reset -- handwritten fonts should NOT be uppercase */
    margin-top: 0.5rem;
    padding: 0.5rem 1rem;
    max-width: 500px;
    margin-left: auto;
    margin-right: auto;
}
```

### Visual Separator Between Text Stack and Snark
```html
<!-- In index.html, between text-stack and snark-message -->
<hr class="snark-separator">
```

```css
.snark-separator {
    border: none;
    border-top: 2px dashed var(--color-card-border);
    width: 60%;
    margin: 1.25rem auto;
    opacity: 0.4;
}
```

### JavaScript Curly Quote Wrapping
```javascript
// In displaySnark() function -- wrap message in Unicode curly double quotes
elements.snarkMessage.textContent = '\u201C' + message + '\u201D';
// U+201C = left double curly quote: "
// U+201D = right double curly quote: "
```

### JavaScript Urgency Color Update
```javascript
// In showContent() function -- use CSS custom properties for darkened colors
if (days <= 7) {
    elements.dayCount.style.color = 'var(--color-urgency-green)';
} else if (days <= 14) {
    elements.dayCount.style.color = 'var(--color-urgency-amber)';
} else {
    elements.dayCount.style.color = 'var(--color-urgency-red)';
}
```

### Responsive Snark on Mobile (480px and below)
```css
@media (max-width: 480px) {
    .snark-message {
        font-size: clamp(1.125rem, 4vw, 1.5rem);
        padding: 0.5rem;
        margin-top: 0.5rem;
    }

    .snark-separator {
        width: 50%;
        margin: 1rem auto;
    }
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Bright urgency colors (#22c55e, #eab308, #ef4444) | Darkened urgency colors (#15803d, #b45309, #dc2626) | Needed for v1.1 cream background | Must darken colors to meet WCAG AA contrast on cream |
| text-transform: uppercase on snark | text-transform: none with handwritten font | Phase 4 change | Handwritten fonts look wrong in all-caps; natural case is essential |
| Straight quotes "text" | Curly quotes \u201Ctext\u201D | Typographic improvement | Professional typography; minor JS change |
| Inter for snark | Caveat handwritten font for snark | Phase 4 change | Creates "someone scribbled this" personality contrast |

**Key migration notes:**
- The existing `.snark-tier-*` CSS classes will need updating. Currently they set `text-transform: uppercase`, `font-weight: 800`, and `letter-spacing: 0.1em`. With Caveat, remove `text-transform: uppercase` and `letter-spacing: 0.1em`. Keep weight variation (Caveat supports 400-700).
- The existing `.snark-message` base style must change from Inter to Caveat font-family.
- Snark tier color classes (currently: black for tiers 0-3, red for tiers 4-5) can remain -- they work with any font.

## Open Questions

1. **Exact urgency tier day cutoffs**
   - What we know: Current JS uses 0-1 (calm), 2-4 (content), 5-7 (concerned), 8-13 (worried), 14-29 (panic), 30+ (meltdown). The urgency COLOR uses different thresholds: 0-7 green, 8-14 yellow, 15+ red. These are independent systems.
   - What's unclear: Whether the color tiers should align with snark tiers or remain as-is. Context says "Claude's discretion."
   - Recommendation: Keep the current color thresholds (0-7 green, 8-14 amber, 15+ red) since they map naturally to a weekly cadence. Just update the color values.

2. **Snark tier font weights with Caveat**
   - What we know: Current CSS uses font-weight 400 for calm tiers and 800 for worried+ tiers. Caveat's max weight is 700.
   - What's unclear: Whether the weight difference (400 vs 700) is noticeable enough with Caveat.
   - Recommendation: Use 400 for tiers 0-1, 600 for tiers 2-3, 700 for tiers 4-5. Test visually.

3. **Snark message uppercase removal impact**
   - What we know: Current snark messages are displayed in uppercase. Some messages are written in all-caps in the JS source (tier 4-5: "SHIP SOMETHING. ANYTHING."). With Caveat and text-transform: none, tiers 0-3 will display in mixed case as written, but tiers 4-5 messages are already uppercase in the source strings.
   - What's unclear: Whether the all-caps source strings look good in a handwritten font.
   - Recommendation: Keep source strings as-is. Caveat handles uppercase text acceptably. The visual escalation from mixed-case (calm) to ALL CAPS (panic) naturally conveys urgency.

## Sources

### Primary (HIGH confidence)
- Google Fonts CSS2 API (direct fetch) -- Verified combined URL returns valid @font-face rules for Big Shoulders Stencil, Caveat, and Inter (31 total rules)
- Google Fonts CSS2 API (direct fetch) -- Verified Caveat single-font URL returns weights 400, 500, 600, 700
- WCAG contrast ratio formula (computed programmatically) -- All urgency color contrast ratios calculated and verified
- Existing codebase analysis -- index.html, style.css, script.js read and analyzed for current patterns, JS DOM dependencies, and CSS architecture

### Secondary (MEDIUM confidence)
- [MDN: font-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-style) -- Italic behavior with fonts lacking italic variants
- [Smashing Magazine: Modern Fluid Typography Using CSS Clamp](https://www.smashingmagazine.com/2022/01/modern-fluid-typography-css-clamp/) -- Best practices for clamp() usage
- [web.dev: Responsive and fluid typography with Baseline CSS features](https://web.dev/articles/baseline-in-action-fluid-type) -- Accessibility concerns with vw-only sizing
- [WebAIM: Contrast and Color Accessibility](https://webaim.org/articles/contrast/) -- WCAG AA/AAA ratio requirements
- [CSS-Tricks: quotes property](https://css-tricks.com/almanac/properties/q/quotes/) -- CSS quotes and Unicode quotation marks
- [freeCodeCamp: Smart Quotes](https://www.freecodecamp.org/news/smart-quotes-single-quote-and-double-quotation-mark-for-copy-paste/) -- Unicode code points for curly quotes

### Tertiary (LOW confidence)
- Multiple "best handwritten Google Fonts" articles from Typewolf, Elementor, Design Shack -- Rankings are subjective but Caveat consistently appears in top recommendations

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH -- Caveat verified via Google Fonts API; no new tools or libraries beyond extending existing font link
- Architecture: HIGH -- All patterns (clamp, CSS custom properties, Google Fonts) already proven in the codebase; this phase extends them
- Pitfalls: HIGH -- Urgency color contrast ratios computed programmatically with WCAG formula; faux-italic behavior documented in MDN spec
- Code examples: HIGH -- Google Fonts URL verified; urgency colors computed mathematically; patterns match existing codebase conventions

**Research date:** 2026-01-26
**Valid until:** 2026-02-26 (stable domain -- CSS, Google Fonts, WCAG standards are not fast-moving)
