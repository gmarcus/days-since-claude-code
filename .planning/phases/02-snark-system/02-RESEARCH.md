# Phase 2: Snark System - Research

**Researched:** 2026-01-23
**Domain:** Tiered messaging system with localStorage rotation and CSS urgency escalation
**Confidence:** HIGH

## Summary

This phase implements an escalating personality system that displays contextual snark messages based on days since release. The technical requirements are straightforward vanilla JavaScript and CSS - no external libraries needed. The existing Phase 1 codebase already includes a localStorage TTL wrapper pattern that can be adapted for message rotation.

The primary challenges are:
1. **Content design** - Writing 5-9 authentic messages per tier across 5-6 tiers (30-50 total messages)
2. **Tier boundary logic** - Clean selection of appropriate tier based on day count
3. **Visit rotation** - Cycling through messages for returning visitors via localStorage
4. **Visual escalation** - CSS treatments that intensify with urgency without modifying the construction stripe background

**Primary recommendation:** Implement a simple tier-selection function that returns both the message array and a tier ID for CSS styling. Use localStorage index rotation (increment mod array length) rather than random selection to ensure visitors see variety on return visits.

## Standard Stack

The established libraries/tools for this domain:

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Vanilla JS | ES6+ | Message selection logic | No dependencies needed for simple array/localStorage operations |
| CSS Custom Properties | Native | Dynamic color theming | Already used in Phase 1; allows JS-driven color changes |
| localStorage | Web API | Message rotation state | Already wrapped in Phase 1 with TTL pattern |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| N/A | - | - | This phase requires no additional libraries |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Index rotation | Random selection | Random can repeat; rotation guarantees variety |
| CSS classes | Inline styles | Classes are cleaner, allow pseudo-elements |
| Hardcoded messages | JSON file | JSON adds fetch complexity; inline is fine for <50 messages |

**Installation:**
```bash
# No installation needed - vanilla JS/CSS only
```

## Architecture Patterns

### Recommended Project Structure
```
script.js
├── // Existing Phase 1 code (localStorage wrapper, day calculation, etc.)
├── // NEW: Snark tier definitions
├── // NEW: Tier selection logic
├── // NEW: Message rotation logic
└── // MODIFIED: showContent() to include snark display

style.css
├── // Existing Phase 1 styles
├── // NEW: .snark-message base class
├── // NEW: .snark-tier-0 through .snark-tier-5 modifiers
└── // NEW: @keyframes for panic-level animations (optional)

index.html
└── // NEW: <div class="snark-message" id="snark-message"></div> below day-label
```

### Pattern 1: Tiered Message Data Structure
**What:** Organize messages as an object keyed by tier ID, with each tier containing an array of messages and metadata
**When to use:** When you need to select from different message pools based on a numeric threshold
**Example:**
```javascript
// Source: Standard JS pattern for tiered content
const SNARK_TIERS = {
  0: {
    name: 'calm',
    minDays: 0,
    maxDays: 1,
    messages: [
      "Fresh release. All is well.",
      "The build is green. Life is good.",
      // ... more messages
    ]
  },
  1: {
    name: 'content',
    minDays: 2,
    maxDays: 4,
    messages: [
      "Perfectly normal release cadence.",
      "Nothing to see here. Move along.",
      // ... more messages
    ]
  },
  // ... tiers 2-5
};
```

### Pattern 2: Tier Selection with Boundaries
**What:** Function that maps day count to tier ID using boundary checks
**When to use:** When tier boundaries are not evenly spaced
**Example:**
```javascript
// Source: Standard threshold selection pattern
function getTierForDays(days) {
  if (days <= 1) return 0;   // calm
  if (days <= 4) return 1;   // content
  if (days <= 7) return 2;   // concerned
  if (days <= 13) return 3;  // worried
  if (days <= 29) return 4;  // panic
  return 5;                   // meltdown (30+)
}
```

### Pattern 3: localStorage Index Rotation
**What:** Store a numeric index that increments on each visit, wrapping via modulo
**When to use:** When you want sequential cycling through options rather than random
**Example:**
```javascript
// Source: Adapted from Phase 1 localStorage pattern
const SNARK_INDEX_KEY = 'snark-message-index';

function getNextMessageIndex(tierMessages) {
  let currentIndex = parseInt(localStorage.getItem(SNARK_INDEX_KEY) || '0', 10);
  const selectedIndex = currentIndex % tierMessages.length;

  // Increment for next visit
  localStorage.setItem(SNARK_INDEX_KEY, String(currentIndex + 1));

  return selectedIndex;
}
```

### Pattern 4: CSS Tier Classes for Visual Escalation
**What:** Apply tier-specific CSS class to style element differently per urgency level
**When to use:** When visual treatment should change with message intensity
**Example:**
```javascript
// Source: Standard class-based theming
function displaySnark(message, tierLevel) {
  const el = document.getElementById('snark-message');
  el.textContent = message;

  // Remove all tier classes, add current
  el.className = 'snark-message';
  el.classList.add(`snark-tier-${tierLevel}`);
}
```

### Anti-Patterns to Avoid
- **Random without memory:** Using `Math.random()` without localStorage means returning visitors may see the same message repeatedly
- **Hardcoded tier boundaries in multiple places:** Define boundaries once in SNARK_TIERS, derive elsewhere
- **Modifying stripe background per tier:** User decision explicitly states stripes stay constant yellow/black
- **Over-engineering:** This is <100 lines of additional code; don't add build tools or frameworks

## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| localStorage persistence | Custom storage abstraction | Phase 1's existing `setWithExpiry`/`getWithExpiry` pattern (adapt for non-TTL use) | Already tested, handles private browsing |
| Day count calculation | Duplicate day math | Phase 1's existing `daysSince()` function | UTC normalization already solved |
| CSS color variables | Inline color assignment | Existing CSS custom properties (`--color-green`, `--color-yellow`, `--color-red`) | Consistent with Phase 1 design system |

**Key insight:** Phase 1 established patterns for localStorage and color theming. Phase 2 should extend these patterns, not replace them.

## Common Pitfalls

### Pitfall 1: Index Overflow for Long-Running Counters
**What goes wrong:** After millions of visits, localStorage index integer could grow very large
**Why it happens:** Increment-only counters without bounds
**How to avoid:** Use modulo when storing, not just when reading: `localStorage.setItem(key, String(index % 1000))`
**Warning signs:** parseInt returning NaN or very large numbers

### Pitfall 2: Message Array Mismatch After Content Updates
**What goes wrong:** If you reduce tier message count, stored index may exceed new array bounds
**Why it happens:** Index persists across code deployments
**How to avoid:** Always use `index % messages.length` when selecting; never trust stored index < array length
**Warning signs:** undefined message displayed

### Pitfall 3: CSS Specificity Conflicts
**What goes wrong:** Tier-specific styles don't apply because base styles are more specific
**Why it happens:** `.snark-message` styles override `.snark-tier-5` styles
**How to avoid:** Use `.snark-message.snark-tier-5` compound selector, or use CSS custom properties that tier classes modify
**Warning signs:** Higher tiers look identical to lower tiers

### Pitfall 4: Message Tone Inconsistency
**What goes wrong:** Some messages feel out of place or don't match tier energy
**Why it happens:** Writing 40+ messages without style guide
**How to avoid:** Establish clear voice examples per tier BEFORE writing all messages; review for consistency
**Warning signs:** Tonal whiplash when cycling through same tier

### Pitfall 5: Day 0 Edge Case
**What goes wrong:** Showing stale "this is fine" message when new release just dropped
**Why it happens:** Not considering release-day experience
**How to avoid:** Tier 0 messages should work for both "day 0" and "day 1" - satisfied but not time-specific
**Warning signs:** "Day 1 already?!" type messages on actual day 0

### Pitfall 6: Forgetting Private Browsing Mode
**What goes wrong:** localStorage throws in private browsing, breaking rotation
**Why it happens:** Not wrapping localStorage access in try/catch
**How to avoid:** Phase 1 pattern already handles this - reuse the same try/catch wrapper approach
**Warning signs:** Console errors in Safari private mode

## Code Examples

Verified patterns from official sources:

### Complete Tier Selection and Display
```javascript
// Source: Synthesized from Phase 1 patterns + standard JS
const SNARK_TIERS = {
  0: { name: 'calm', messages: [/* 5-9 messages */] },
  1: { name: 'content', messages: [/* 5-9 messages */] },
  2: { name: 'concerned', messages: [/* 5-9 messages */] },
  3: { name: 'worried', messages: [/* 5-9 messages */] },
  4: { name: 'panic', messages: [/* 5-9 messages */] },
  5: { name: 'meltdown', messages: [/* 5-9 messages with {days} placeholder */] }
};

function getTierForDays(days) {
  if (days <= 1) return 0;
  if (days <= 4) return 1;
  if (days <= 7) return 2;
  if (days <= 13) return 3;
  if (days <= 29) return 4;
  return 5;
}

function getSnarkMessage(days) {
  const tierLevel = getTierForDays(days);
  const tier = SNARK_TIERS[tierLevel];
  const messages = tier.messages;

  // Get rotating index
  let storedIndex = 0;
  try {
    storedIndex = parseInt(localStorage.getItem('snark-index') || '0', 10);
    localStorage.setItem('snark-index', String((storedIndex + 1) % 1000));
  } catch (e) {
    // Private browsing - use random fallback
    storedIndex = Math.floor(Math.random() * messages.length);
  }

  let message = messages[storedIndex % messages.length];

  // For high tiers, inject actual day count
  if (tierLevel >= 4 && message.includes('{days}')) {
    message = message.replace('{days}', String(days));
  }

  return { message, tierLevel, tierName: tier.name };
}
```

### CSS Tier Styling with Escalation
```css
/* Source: Standard CSS custom property theming */
.snark-message {
  font-family: 'Big Shoulders Stencil Display', sans-serif;
  font-weight: 400;
  font-size: clamp(0.875rem, 2vw + 0.5rem, 1.25rem);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-top: 1rem;
  padding: 0.5rem 1rem;
  transition: color 0.3s ease, text-shadow 0.3s ease;
}

/* Tier 0-1: Calm - standard black text */
.snark-message.snark-tier-0,
.snark-message.snark-tier-1 {
  color: var(--color-black);
  text-shadow:
    1px 1px 0 var(--color-stripe-primary),
    -1px -1px 0 var(--color-stripe-primary);
}

/* Tier 2-3: Concerned/Worried - darker, bolder */
.snark-message.snark-tier-2,
.snark-message.snark-tier-3 {
  color: var(--color-black);
  font-weight: 800;
  text-shadow:
    2px 2px 0 var(--color-stripe-primary),
    -1px -1px 0 var(--color-stripe-primary);
}

/* Tier 4: Panic - red text, heavy shadow */
.snark-message.snark-tier-4 {
  color: var(--color-red);
  font-weight: 800;
  text-shadow:
    2px 2px 0 var(--color-black),
    -1px -1px 0 var(--color-black);
}

/* Tier 5: Meltdown - red, larger, optional pulse */
.snark-message.snark-tier-5 {
  color: var(--color-red);
  font-weight: 800;
  font-size: clamp(1rem, 2.5vw + 0.5rem, 1.5rem);
  text-shadow:
    3px 3px 0 var(--color-black),
    -1px -1px 0 var(--color-black);
  animation: subtle-pulse 2s ease-in-out infinite;
}

@keyframes subtle-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.85; }
}
```

### Dynamic Day Insertion for High Tiers
```javascript
// Source: Standard string interpolation pattern
const meltdownMessages = [
  "Day {days}. We don't talk about day {days}.",
  "{days} DAYS. This is not a drill.",
  "Day {days} and counting... and counting... and counting...",
  "ALERT: {days} days since last release. Send help.",
  "{days}?! At this point we're building pyramids."
];

// Usage: message.replace('{days}', String(actualDays))
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Random message selection | Index rotation via localStorage | Best practice | Guarantees variety for returning visitors |
| Inline style changes | CSS custom properties + class toggles | CSS3+ | Cleaner separation, easier theming |
| Fixed tier boundaries | Configurable tier definitions | Always preferred | Easy to tune thresholds without logic changes |

**Deprecated/outdated:**
- None for this simple use case; vanilla JS patterns remain stable

## Open Questions

Things that couldn't be fully resolved:

1. **Exact tier boundary tuning**
   - What we know: User wants first escalation at day 2, full panic at day 14+
   - What's unclear: Exact boundaries for middle tiers (content, concerned, worried)
   - Recommendation: Start with 0-1/2-4/5-7/8-13/14-29/30+ and adjust based on feel

2. **Message reset on new release**
   - What we know: Rotation index persists across releases
   - What's unclear: Should index reset when new release detected?
   - Recommendation: Keep simple - index rotation is per-tier anyway, so new releases just show tier-0 messages

3. **Pulse animation at meltdown tier**
   - What we know: User wants escalating visual treatment
   - What's unclear: Whether animation is desired or just stronger static styling
   - Recommendation: Implement subtle pulse (opacity only) that can be easily removed if distracting

## Message Writing Guidelines

### Tier Voice Reference (Based on User Decisions)

| Tier | Name | Days | Voice | Energy |
|------|------|------|-------|--------|
| 0 | calm | 0-1 | Satisfied, professional | "Fresh release. All is well." |
| 1 | content | 2-4 | Casual, unbothered | "This is fine. Everything is fine." |
| 2 | concerned | 5-7 | Noticing, slight worry | Developer starting to check the calendar |
| 3 | worried | 8-13 | Visible stress, denial | "This is fine" dog energy |
| 4 | panic | 14-29 | Full alert, ALL CAPS allowed | "WE SHOULD SHIP SOMETHING" |
| 5 | meltdown | 30+ | Absurdist catastrophizing | Include {days} for extra drama |

### Message Writing Tips
- **Tech worker gallows humor:** Reference sprints, tech debt, standups, "just ship it"
- **Construction puns:** "Under construction since...", worker break jokes, permits/inspections
- **Developer culture:** Git blame, "works on my machine", deploy fridays
- **Escalation markers:** Longer messages, more punctuation, capitalization at high tiers
- **Avoid:** Genuine negativity, blaming users, dated pop culture references

### Example Messages Per Tier

**Tier 0 (calm):**
- "Fresh release. All is well."
- "Build passed. Tests green. Ship day achieved."
- "Changelog updated. Developers at ease."

**Tier 2 (concerned):**
- "The sprint is going great. Totally on track. Yep."
- "Just a few more edge cases to handle..."
- "Roadmap says we're 'close to shipping'"

**Tier 4 (panic):**
- "SHIP SOMETHING. ANYTHING."
- "THE BACKLOG CANNOT SUSTAIN THIS"
- "WHO APPROVED THIS SPRINT LENGTH?!"

**Tier 5 (meltdown, with {days}):**
- "Day {days}. We don't talk about day {days}."
- "{days} DAYS WITHOUT A RELEASE. THIS IS A CONSTRUCTION ZONE NOT A MUSEUM."

## Sources

### Primary (HIGH confidence)
- Phase 1 codebase (`/Users/glenn/Desktop/test-gsd/script.js`, `/Users/glenn/Desktop/test-gsd/style.css`) - Existing localStorage and CSS patterns
- [MDN Web Docs - CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties) - CSS variables reference

### Secondary (MEDIUM confidence)
- [GeeksforGeeks - localStorage Array Storage](https://www.geeksforgeeks.org/javascript/how-to-store-an-array-in-localstorage/) - localStorage patterns
- [LogRocket - localStorage Guide](https://blog.logrocket.com/localstorage-javascript-complete-guide/) - localStorage best practices
- [Know Your Meme - This Is Fine](https://knowyourmeme.com/memes/this-is-fine) - "This is fine" meme context for tone reference
- [CSS Pulse Animation - Marko Denic](https://markodenic.com/css-pulse-animation/) - Animation patterns

### Tertiary (LOW confidence)
- [ProgrammerHumor.io](https://programmerhumor.io/) - Developer humor reference (tone inspiration only)
- [Letsbuild - Hilarious Construction Signs](https://www.letsbuild.com/blog/hilarious-construction-signs) - Construction humor inspiration

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - Vanilla JS/CSS, no external dependencies needed
- Architecture: HIGH - Patterns derived from existing Phase 1 code and standard JS practices
- Pitfalls: HIGH - Common localStorage and CSS issues are well-documented
- Message content: MEDIUM - Voice guidelines clear, but final messages require writing/iteration

**Research date:** 2026-01-23
**Valid until:** 2026-02-23 (30 days - stable patterns, no fast-moving dependencies)
