# Architecture Patterns

**Domain:** Single-page web app (static HTML/CSS/JS)
**Researched:** 2026-01-23
**Confidence:** HIGH

## Recommended Architecture

This app follows a **simple three-layer client-side architecture** with no build step:

```
┌─────────────────────────────────────────────────────────┐
│                      index.html                          │
│  ┌─────────────────────────────────────────────────────┐ │
│  │                 Presentation Layer                   │ │
│  │         (HTML structure + CSS styling)               │ │
│  │                                                      │ │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  │ │
│  │  │ Sign Frame  │  │ Day Counter │  │ Snark Text  │  │ │
│  │  │   (CSS)     │  │   (DOM)     │  │   (DOM)     │  │ │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  │ │
│  └─────────────────────────────────────────────────────┘ │
│                           ▲                              │
│                           │ updates                      │
│  ┌─────────────────────────────────────────────────────┐ │
│  │                  Logic Layer                         │ │
│  │                   (app.js)                           │ │
│  │                                                      │ │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  │ │
│  │  │ Date Calc   │  │ Snark Pick  │  │ DOM Update  │  │ │
│  │  │  Function   │  │  Function   │  │  Function   │  │ │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  │ │
│  └─────────────────────────────────────────────────────┘ │
│                           ▲                              │
│                           │ data                         │
│  ┌─────────────────────────────────────────────────────┐ │
│  │                  Data Layer                          │ │
│  │              (api.js or inline)                      │ │
│  │                                                      │ │
│  │  ┌─────────────────────────────────────────────────┐ │ │
│  │  │  GitHub API Fetch (releases/latest endpoint)   │ │ │
│  │  └─────────────────────────────────────────────────┘ │ │
│  └─────────────────────────────────────────────────────┘ │
│                           ▲                              │
│                           │ HTTP                         │
└───────────────────────────┼─────────────────────────────┘
                            │
              ┌─────────────▼─────────────┐
              │      GitHub REST API       │
              │  /repos/{owner}/{repo}/    │
              │     releases/latest        │
              └───────────────────────────┘
```

### Component Boundaries

| Component | Responsibility | Communicates With |
|-----------|---------------|-------------------|
| **index.html** | Document structure, element containers for dynamic content | Loads CSS and JS |
| **styles.css** | Visual presentation, construction sign aesthetic, responsive layout | None (passive) |
| **app.js** | Orchestration: init on load, coordinate data fetch, compute days, select snark, update DOM | GitHub API, DOM elements |
| **DOM elements** | Display containers for day count and snark message | Updated by app.js |
| **GitHub API** | Source of truth for release date | Called by app.js via fetch() |

### Data Flow

```
1. Page Load
   └─→ index.html loads
       └─→ CSS applies (sign appears with loading state)
       └─→ app.js executes

2. API Request
   └─→ fetch('https://api.github.com/repos/anthropics/claude-code/releases/latest')
       ├─→ Success: parse JSON, extract published_at
       └─→ Failure: show fallback message

3. Date Calculation
   └─→ Input: published_at (ISO 8601 timestamp)
   └─→ Output: integer days since release

4. Snark Selection
   └─→ Input: days count
   └─→ Output: message string (escalates with days)

5. DOM Update
   └─→ dayCountElement.textContent = days
   └─→ snarkElement.textContent = message
```

## Component Design

### HTML Structure (index.html)

Minimal semantic HTML serving as mounting points:

```html
<div class="safety-sign">
  <div class="sign-header">DAYS SINCE LAST CLAUDE CODE RELEASE</div>
  <div class="day-counter" id="day-count">...</div>
  <div class="snark-message" id="snark">Loading...</div>
</div>
```

**Boundary:** HTML defines *where* content goes, not *what* content is. All dynamic text comes from JavaScript.

### CSS Styling (styles.css)

Self-contained presentation layer:

- Construction sign visual (yellow/black, industrial aesthetic)
- Large, prominent day counter
- Snark message area with appropriate typography
- Responsive breakpoints for mobile/desktop
- Loading and error state styling

**Boundary:** CSS handles appearance only. No JavaScript in CSS, no layout logic in JS.

### JavaScript Logic (app.js)

Single file with clear function separation:

```javascript
// Data: API interaction
async function fetchLatestRelease() { ... }

// Logic: Pure computation
function calculateDaysSince(isoDateString) { ... }
function selectSnarkMessage(days) { ... }

// Presentation: DOM updates
function updateDisplay(days, message) { ... }
function showError(errorMessage) { ... }

// Orchestration: Entry point
async function init() { ... }

// Bootstrap
document.addEventListener('DOMContentLoaded', init);
```

**Boundary:** Each function has single responsibility. API, computation, and DOM manipulation are separated.

## Patterns to Follow

### Pattern 1: Progressive Enhancement with Graceful Degradation

**What:** Show meaningful content even when API fails
**When:** Always - API calls can fail for many reasons
**Example:**
```javascript
async function init() {
  try {
    const release = await fetchLatestRelease();
    const days = calculateDaysSince(release.published_at);
    const snark = selectSnarkMessage(days);
    updateDisplay(days, snark);
  } catch (error) {
    showError("Couldn't fetch release data. The suspense continues...");
  }
}
```

### Pattern 2: Explicit HTTP Error Handling

**What:** Check response.ok before parsing JSON
**When:** Every fetch() call
**Why:** fetch() only rejects on network errors, not HTTP errors (404, 500, etc.)
**Example:**
```javascript
async function fetchLatestRelease() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status}`);
  }
  return response.json();
}
```

### Pattern 3: Pure Functions for Testability

**What:** Date calculation and snark selection as pure functions (input in, output out, no side effects)
**When:** Any logic that can be isolated
**Why:** Easy to test, easy to reason about, no hidden dependencies
**Example:**
```javascript
// Pure function - same input always gives same output
function calculateDaysSince(isoDateString) {
  const releaseDate = new Date(isoDateString);
  const now = new Date();
  const diffMs = now - releaseDate;
  return Math.floor(diffMs / (1000 * 60 * 60 * 24));
}
```

### Pattern 4: Snark Escalation via Threshold Array

**What:** Define snark messages with day thresholds for easy tuning
**When:** Any tiered content that changes based on a numeric value
**Example:**
```javascript
const SNARK_THRESHOLDS = [
  { days: 0, message: "Fresh off the press!" },
  { days: 1, message: "One day? That's basically now." },
  { days: 7, message: "A week already? Time flies." },
  { days: 30, message: "A month? Starting to feel it..." },
  { days: 90, message: "Three months. We're getting worried." },
  // ... escalates further
];

function selectSnarkMessage(days) {
  // Find highest matching threshold
  for (let i = SNARK_THRESHOLDS.length - 1; i >= 0; i--) {
    if (days >= SNARK_THRESHOLDS[i].days) {
      return SNARK_THRESHOLDS[i].message;
    }
  }
  return SNARK_THRESHOLDS[0].message;
}
```

## Anti-Patterns to Avoid

### Anti-Pattern 1: Mixing API Logic with DOM Updates

**What:** Fetching data and updating DOM in same function
**Why bad:** Hard to test, hard to reuse, hard to add loading states
**Instead:** Separate fetch, compute, and display functions

```javascript
// BAD
async function loadAndShow() {
  const response = await fetch(url);
  const data = await response.json();
  document.getElementById('count').textContent = calculateDays(data.published_at);
}

// GOOD
async function init() {
  const data = await fetchLatestRelease();  // fetch
  const days = calculateDaysSince(data.published_at);  // compute
  updateDisplay(days);  // display
}
```

### Anti-Pattern 2: No Loading State

**What:** Leaving elements empty or with placeholder text during fetch
**Why bad:** Users see blank content or confusing placeholder
**Instead:** Show explicit loading indicator, then replace with actual content

### Anti-Pattern 3: Swallowing Errors

**What:** Empty catch blocks or silent failures
**Why bad:** User has no idea something went wrong
**Instead:** Always show user-facing error state when things fail

```javascript
// BAD
catch (error) {
  console.error(error);  // User sees nothing
}

// GOOD
catch (error) {
  console.error(error);
  showError("Something went wrong. Please refresh.");
}
```

### Anti-Pattern 4: Hardcoding Repository in Multiple Places

**What:** Scattering 'anthropics/claude-code' throughout the code
**Why bad:** If repo changes, must find and update all occurrences
**Instead:** Define constants at top of file

```javascript
const OWNER = 'anthropics';
const REPO = 'claude-code';
const API_URL = `https://api.github.com/repos/${OWNER}/${REPO}/releases/latest`;
```

## File Structure

```
project-root/
├── index.html      # Single HTML page
├── styles.css      # All styling
├── app.js          # All JavaScript logic
└── assets/         # Optional: fonts, images if needed
    └── (empty or minimal)
```

**Rationale:** For a single-page app this simple, one file per concern (structure, style, behavior) is sufficient. No build step, no bundler, no complexity.

## Build Order (Dependencies)

Phase ordering based on component dependencies:

```
Phase 1: Static Structure
├── index.html (basic semantic structure)
├── styles.css (construction sign appearance)
└── No JS yet - sign displays with placeholder text

Phase 2: API Integration
├── fetchLatestRelease() function
├── Error handling for API failures
└── Console logging to verify data shape

Phase 3: Core Logic
├── calculateDaysSince() function
├── selectSnarkMessage() with thresholds array
└── Can test with mock dates before connecting to API

Phase 4: DOM Integration
├── updateDisplay() function
├── showError() function
├── init() orchestrator
└── Connect everything, test end-to-end

Phase 5: Polish
├── Loading states
├── Responsive refinements
├── Edge cases (very old release, very new release)
└── Final snark message tuning
```

**Key dependency:** Styling can be done independently of JavaScript. API integration must precede DOM integration (need to know data shape). Core logic can be developed and tested independently.

## Scalability Considerations

| Concern | Current Scale | If Scope Expands |
|---------|---------------|------------------|
| API calls | Single call on load | Add caching, rate limit awareness |
| DOM updates | 2 elements | Component functions if more elements |
| Snark messages | Array in JS | Could move to JSON file if many |
| Multiple repos | N/A | Parameterize, but probably YAGNI |

**For this project:** Keep it simple. The architecture handles the requirements without over-engineering.

## GitHub API Specifics

**Endpoint:** `GET https://api.github.com/repos/anthropics/claude-code/releases/latest`

**Key response field:** `published_at` (ISO 8601 timestamp, e.g., "2024-12-15T18:30:00Z")

**Rate limits:**
- Unauthenticated: 60 requests/hour (plenty for this use case)
- No auth needed for public repo

**CORS:** GitHub API allows cross-origin requests from browsers.

**Important note:** `published_at` represents "the date of the commit used for the release, and not the date when the release was drafted or published" per GitHub docs. For day counting purposes, this is the appropriate date.

## Sources

- [GitHub REST API - Releases Endpoint](https://docs.github.com/en/rest/releases/releases) (HIGH confidence)
- [GitHub REST API Best Practices](https://docs.github.com/en/rest/using-the-rest-api/best-practices-for-using-the-rest-api) (HIGH confidence)
- [MDN - Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) (HIGH confidence)
- [Patterns.dev - JavaScript Design Patterns](https://www.patterns.dev/) (MEDIUM confidence)
- [Vanilla JS SPA Architecture](https://blog.jeremylikness.com/blog/build-a-spa-site-with-vanillajs/) (MEDIUM confidence)
