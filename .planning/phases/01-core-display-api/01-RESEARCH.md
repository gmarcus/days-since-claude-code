# Phase 1: Core Display & API - Research

**Researched:** 2026-01-23
**Domain:** Single-page web app with GitHub API integration
**Confidence:** HIGH

## Summary

This phase builds a single-page web app displaying days since the last Claude Code release, styled as a work zone construction barricade. The technical scope is vanilla HTML/CSS/JS (no framework), fetching from GitHub's public releases API, with localStorage caching to avoid rate limits.

Research confirms: GitHub's public releases API returns `published_at` timestamps, unauthenticated requests are limited to 60/hour per IP (making caching essential), and the visual aesthetic requires orange/white diagonal stripes with stencil typography. The day calculation requires UTC normalization to avoid timezone and DST issues.

**Primary recommendation:** Use vanilla JS with `fetch()` for API calls, implement localStorage with TTL wrapper pattern, and use CSS `repeating-linear-gradient()` for construction stripes with Google Fonts for stencil typography.

## Standard Stack

The established libraries/tools for this domain:

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Vanilla JS | ES2020+ | Core logic | No framework needed for single page; `fetch()` and `async/await` are native |
| CSS3 | N/A | Styling | `clamp()`, gradients, and CSS custom properties natively handle responsive typography and patterns |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Google Fonts | N/A | Stencil typography | Use Big Shoulders Stencil Display for the day counter number |
| None | - | No dependencies | This is intentionally a zero-dependency project |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Vanilla JS | date-fns or Day.js | Overkill for single date calculation; adds 6-20KB |
| Google Fonts | Self-hosted font | Adds build complexity; Google Fonts are cached across sites |
| localStorage wrapper | localstorage-slim npm | Adds dependency for trivial functionality |

**Installation:**
```bash
# No npm dependencies - static files only
# Just create index.html, style.css, script.js
```

## Architecture Patterns

### Recommended Project Structure
```
/
├── index.html          # Single page entry point
├── style.css           # All styles (no CSS-in-JS)
└── script.js           # All logic (no modules needed)
```

### Pattern 1: Fetch with Error Handling
**What:** Proper fetch() error handling for both network and HTTP errors
**When to use:** All API calls
**Example:**
```javascript
// Source: https://web.dev/articles/fetch-api-error-handling
async function fetchRelease() {
    let response;
    try {
        response = await fetch('https://api.github.com/repos/anthropics/claude-code/releases/latest');
    } catch (error) {
        // Network error (offline, DNS failure)
        throw new Error('Network error: Unable to reach GitHub');
    }

    if (!response.ok) {
        if (response.status === 403 || response.status === 429) {
            throw new Error('Rate limited: Too many requests');
        }
        throw new Error(`HTTP error: ${response.status}`);
    }

    return response.json();
}
```

### Pattern 2: localStorage with TTL
**What:** Wrapper functions for localStorage with automatic expiration
**When to use:** Caching API responses
**Example:**
```javascript
// Source: https://www.sohamkamani.com/javascript/localstorage-with-ttl-expiry/
function setWithExpiry(key, value, ttlMs) {
    const item = {
        value: value,
        expiry: Date.now() + ttlMs
    };
    localStorage.setItem(key, JSON.stringify(item));
}

function getWithExpiry(key) {
    const itemStr = localStorage.getItem(key);
    if (!itemStr) return null;

    const item = JSON.parse(itemStr);
    if (Date.now() > item.expiry) {
        localStorage.removeItem(key);
        return null;
    }
    return item.value;
}
```

### Pattern 3: UTC Date Calculation
**What:** Days-since calculation using UTC to avoid timezone/DST issues
**When to use:** Calculating days since release
**Example:**
```javascript
// Source: https://www.geeksforgeeks.org/javascript/how-to-calculate-the-number-of-days-between-two-dates-in-javascript/
function daysSince(isoDateString) {
    const releaseDate = new Date(isoDateString);
    const now = new Date();

    // Convert to UTC midnight to avoid DST/timezone issues
    const releaseUtc = Date.UTC(
        releaseDate.getUTCFullYear(),
        releaseDate.getUTCMonth(),
        releaseDate.getUTCDate()
    );
    const nowUtc = Date.UTC(
        now.getUTCFullYear(),
        now.getUTCMonth(),
        now.getUTCDate()
    );

    const MS_PER_DAY = 24 * 60 * 60 * 1000;
    return Math.floor((nowUtc - releaseUtc) / MS_PER_DAY);
}
```

### Anti-Patterns to Avoid
- **Trusting fetch rejection for HTTP errors:** fetch() only rejects on network failures, not 4xx/5xx status codes. Always check `response.ok`.
- **Using local timezone for date math:** `new Date().getDate()` uses local time; DST transitions can cause off-by-one errors.
- **Not handling JSON parse errors:** API might return HTML error page; wrap `response.json()` in try-catch.
- **Checking cache TTL on write:** Check expiry on read, not write. Lazy expiration is simpler and sufficient.

## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Diagonal stripes | Canvas/SVG generation | CSS `repeating-linear-gradient()` | Native, performant, trivial to implement |
| Responsive font sizing | JS resize handlers | CSS `clamp()` with vw+rem | Native, no JS needed, accessible |
| Cache expiration | Custom timer/cleanup | localStorage TTL wrapper pattern | Simple read-time check, no background processes |
| Loading spinner | GIF or custom animation | Pure CSS spinner | No network request, smaller payload |

**Key insight:** Every problem in this phase has a native browser solution. The complexity budget should go to the visual aesthetic, not infrastructure.

## Common Pitfalls

### Pitfall 1: GitHub API Rate Limiting
**What goes wrong:** Unauthenticated requests limited to 60/hour per IP. Rapid page refreshes during development or multiple users behind same NAT exhaust limit.
**Why it happens:** GitHub tracks by IP, not user. Shared networks (office, university) share limits.
**How to avoid:** Cache response in localStorage with 5-minute TTL minimum. Check cache before API call.
**Warning signs:** HTTP 403 or 429 response with `x-ratelimit-remaining: 0` header.

### Pitfall 2: vw-Only Typography Breaking Zoom
**What goes wrong:** Using only viewport units (e.g., `font-size: 10vw`) prevents browser zoom from increasing text size.
**Why it happens:** `vw` units scale with viewport, not zoom level. WCAG requires text resizable to 200%.
**How to avoid:** Combine vw with rem: `clamp(2rem, 8vw + 1rem, 12rem)`. The rem component scales with zoom.
**Warning signs:** Text doesn't change size when user presses Cmd/Ctrl +.

### Pitfall 3: Date Math Across DST Boundaries
**What goes wrong:** Days-since calculation off by one on DST transition dates (spring forward, fall back).
**Why it happens:** Local time "skips" or "repeats" hours; naive subtraction gets wrong day count.
**How to avoid:** Always use `Date.UTC()` for both dates before calculating difference.
**Warning signs:** Day count changes at wrong time of day for user's timezone.

### Pitfall 4: Assuming fetch() Rejects on HTTP Errors
**What goes wrong:** Error handling only catches network failures; 403/429/500 responses appear as "success".
**Why it happens:** `fetch()` resolves promise for any HTTP response, only rejects on network failure.
**How to avoid:** Always check `response.ok` before processing. Throw explicit errors for non-2xx.
**Warning signs:** App shows "undefined" or crashes when API returns error response.

### Pitfall 5: localStorage in Private Browsing
**What goes wrong:** `localStorage.setItem()` throws error in Safari private browsing mode.
**Why it happens:** Safari Private mode historically threw on localStorage writes (now quotaExceededError with 0 quota).
**How to avoid:** Wrap localStorage calls in try-catch. Degrade gracefully to no-cache behavior.
**Warning signs:** App crashes for users who habitually use private browsing.

## Code Examples

Verified patterns from official sources:

### GitHub API Response Structure
```javascript
// Source: https://api.github.com/repos/anthropics/claude-code/releases/latest
// Key fields from actual API response:
{
    "tag_name": "v2.1.17",
    "published_at": "2026-01-22T21:46:31Z",  // ISO 8601 UTC timestamp
    "name": "Claude Code 2.1.17"
}
```

### Construction Stripes CSS
```css
/* Source: https://css-tricks.com/stripes-css/ */
.construction-stripes {
    background: repeating-linear-gradient(
        -45deg,
        #ff6600,           /* Orange */
        #ff6600 20px,
        #ffffff 20px,      /* White */
        #ffffff 40px
    );
}
```

### Responsive Hero Number
```css
/* Source: https://www.smashingmagazine.com/2022/01/modern-fluid-typography-css-clamp/ */
.day-count {
    /* Scales from 4rem to 15rem based on viewport, with rem for zoom accessibility */
    font-size: clamp(4rem, 15vw + 1rem, 15rem);
    font-family: 'Big Shoulders Stencil Display', sans-serif;
    font-weight: 800;
}
```

### Pure CSS Loading Spinner
```css
/* Source: https://loading.io/css/ */
.loader {
    width: 48px;
    height: 48px;
    border: 5px solid #ff6600;
    border-bottom-color: transparent;
    border-radius: 50%;
    animation: rotation 1s linear infinite;
}

@keyframes rotation {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| jQuery AJAX | Native fetch() | 2015+ widely | No jQuery needed for simple API calls |
| Breakpoint media queries | CSS clamp() fluid typography | 2020 | No media queries needed for responsive text |
| JS-based resize handlers | CSS viewport units + clamp | 2020 | Pure CSS responsive sizing |
| Cookie-based caching | localStorage with TTL | 2010+ | Simpler, larger storage quota |

**Deprecated/outdated:**
- XMLHttpRequest: Replaced by fetch() for new projects
- Media query ranges for font sizes: clamp() is simpler for fluid typography
- Polyfills for CSS custom properties: 98%+ browser support as of 2024

## Open Questions

Things that couldn't be fully resolved:

1. **Exact color urgency thresholds**
   - What we know: CONTEXT.md says "green at low counts, red/alarming at high counts"
   - What's unclear: What day counts trigger color changes (e.g., 0-7 green, 8-14 yellow, 15+ red?)
   - Recommendation: Planner should define thresholds; suggest 7/14/30 as reasonable breakpoints

2. **Loading indicator style**
   - What we know: CONTEXT.md lists this as Claude's discretion
   - What's unclear: Should it be construction-themed or minimal?
   - Recommendation: Use simple CSS spinner in orange; matches theme without over-engineering

3. **Animation on number**
   - What we know: CONTEXT.md lists this as Claude's discretion
   - What's unclear: Entrance animation, pulse, or static?
   - Recommendation: Subtle fade-in on load; avoid continuous animation that distracts from the number

## Sources

### Primary (HIGH confidence)
- [GitHub Releases API Documentation](https://docs.github.com/en/rest/releases/releases) - Endpoint structure, response fields
- [GitHub Rate Limits Documentation](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) - 60 req/hour unauthenticated, header names
- [MDN Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) - Error handling behavior
- [web.dev Fetch Error Handling](https://web.dev/articles/fetch-api-error-handling) - Complete error handling patterns
- [Smashing Magazine Fluid Typography](https://www.smashingmagazine.com/2022/01/modern-fluid-typography-css-clamp/) - clamp() patterns and accessibility
- [CSS-Tricks Stripes in CSS](https://css-tricks.com/stripes-css/) - repeating-linear-gradient patterns

### Secondary (MEDIUM confidence)
- [localStorage TTL Pattern](https://www.sohamkamani.com/javascript/localstorage-with-ttl-expiry/) - setWithExpiry/getWithExpiry implementation
- [GeeksforGeeks Date Calculation](https://www.geeksforgeeks.org/javascript/how-to-calculate-the-number-of-days-between-two-dates-in-javascript/) - UTC normalization pattern
- [loading.io CSS Spinners](https://loading.io/css/) - Pure CSS spinner patterns
- [Google Fonts Big Shoulders Stencil](https://fonts.google.com/specimen/Big+Shoulders+Stencil+Display) - Industrial stencil typography

### Tertiary (LOW confidence)
- Web search results for construction sign aesthetics - General guidance, no code references

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - Vanilla JS/CSS is explicitly required by PROJECT.md, no library decisions needed
- Architecture: HIGH - Patterns verified against official documentation (MDN, web.dev)
- Pitfalls: HIGH - GitHub rate limits verified against official docs; CSS accessibility from authoritative sources

**Research date:** 2026-01-23
**Valid until:** 2026-02-23 (30 days - stable domain, no fast-moving dependencies)
