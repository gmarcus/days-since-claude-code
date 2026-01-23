# Project Research Summary

**Project:** Claude Code Release Day Counter
**Domain:** Single-page web app / Novelty counter
**Researched:** 2026-01-23
**Confidence:** HIGH

## Executive Summary

This is a single-page novelty web app that displays the number of days since the last Claude Code release, styled as a construction safety sign with escalating snark messages. Research conclusively shows this should be built with **vanilla HTML/CSS/JavaScript with zero build tools** — not a compromise, but the correct technical choice. Modern CSS (2025) provides native nesting and custom properties that eliminate preprocessor needs, and the Fetch API handles simple GitHub REST API calls without libraries. Frameworks like React would add 40KB+ bundle size and build complexity for a project that needs neither state management nor component reuse.

The recommended architecture is a clean three-layer client-side pattern: presentation (HTML/CSS for the construction sign aesthetic), logic (pure functions for date calculation and snark selection), and data (GitHub releases API fetch with aggressive caching). The key differentiator is personality through snark message escalation — calm at day 0-3, full panic mode at 30+ days. This requires curated message tiers, not just generic counter display.

The critical risk is **shared IP rate limiting** (60 requests/hour per IP address, not per user). Users behind corporate NATs or VPNs will exhaust this collectively. Mitigation requires localStorage caching with 1-4 hour TTL from day one, not bolted on later. Secondary risks include fetch() silent failures on HTTP errors (must check `response.ok` explicitly) and timezone-sensitive day calculations (must normalize to UTC calendar days). These are all addressable with correct patterns from the start.

## Key Findings

### Recommended Stack

The stack is deliberately minimal, optimized for simplicity and zero maintenance burden. Modern CSS (2025) has native features that previously required preprocessors — nesting (91% browser support), custom properties, clamp() for fluid typography. JavaScript ES2022+ provides async/await and the Fetch API natively, eliminating need for transpilation or axios. GitHub Pages provides free HTTPS hosting with zero configuration for static files.

**Core technologies:**
- **HTML5**: Semantic structure, zero build step, universal browser support
- **CSS3 (native)**: Modern features (nesting, variables, grid) eliminate preprocessor need; custom CSS is faster for unique construction sign design than Tailwind
- **JavaScript ES2022+**: Native modules, Fetch API, async/await — no framework needed for single-page, single-purpose app
- **GitHub REST API**: `/repos/{owner}/{repo}/releases/latest` endpoint, CORS-enabled, 60 req/hour unauthenticated is sufficient with caching
- **GitHub Pages**: Free hosting, automatic HTTPS, zero CI/CD configuration

**What NOT to use:**
- React/Vue/Svelte: Frameworks solve problems this project doesn't have (component reuse, routing, state management)
- Tailwind CSS: Requires build step; custom sign design needs custom CSS anyway
- TypeScript: Single file with simple logic — type overhead exceeds value
- Any NPM packages: No node_modules = no dependency management complexity

### Expected Features

The feature set is intentionally constrained. Novelty counter apps succeed through simplicity and personality, not feature bloat.

**Must have (table stakes):**
- **Accurate day count**: Core value proposition — must calculate correctly from last release date to now
- **Auto-fetch release data**: Users expect current data without manual intervention (GitHub REST API)
- **Instant load**: Single-purpose sites must be snappy (<1s load) or the joke dies
- **Mobile responsive**: Users share links; recipients view on any device
- **Clear visual hierarchy**: The number must dominate for instant comprehension
- **Readable at a glance**: One-purpose site answers ONE question instantly

**Should have (competitive differentiators):**
- **Escalating snark messages**: Personality makes it memorable (0-3 days: calm, 30+ days: panic mode)
- **Construction sign aesthetic**: Distinctive visual identity, meme-ready screenshots (industrial fonts, yellow/black safety colors)
- **Contextual message tiers**: 4-6 tiers with distinct tone shifts based on day count
- **Last release info**: Show version number and date for context (already in API response)
- **Dark mode**: 2026 dev audience expects the choice; CSS custom properties make trivial
- **"Day 0" celebration state**: Special message/visual when count is 0-1 creates shareworthy moment

**Defer (v2+):**
- **Animations**: Subtle microinteractions (number flip, sign wobble) are polish, not core
- **Social card optimization**: Can ship plain then enhance
- **Historical data/charts**: Over-engineering a glance-and-laugh product

**Anti-features (explicitly avoid):**
- User accounts, multiple counters, notifications, configuration options, comments, PWA features, backend/database — all add complexity without user value

### Architecture Approach

The architecture is a simple three-layer client-side pattern with clear separation of concerns. The presentation layer (HTML structure + CSS construction sign aesthetic) is passive. The logic layer (app.js) contains pure functions for date calculation and snark selection that are testable independently. The data layer handles GitHub API fetch with explicit error handling and caching. All layers remain in separate files (index.html, styles.css, app.js) for clarity — no build step means source code IS running code.

**Major components:**
1. **GitHub API client** — Fetches `/releases/latest`, handles rate limits (403/429), checks `response.ok` explicitly (fetch() doesn't reject on HTTP errors)
2. **Date calculator** — Pure function normalizing to UTC calendar days to avoid timezone edge cases
3. **Snark selector** — Threshold array maps day counts to escalating messages (0→calm, 30+→panic)
4. **DOM updater** — Three-state UI (loading/success/error), updates day count and snark message elements
5. **Cache manager** — localStorage with TTL (1-4 hours), critical for rate limit mitigation

**Key patterns:**
- Progressive enhancement with graceful degradation (show cached data when API fails)
- Pure functions for testability (date calc, snark selection have no side effects)
- Explicit HTTP error handling (check `response.ok` before parsing JSON)
- Snark escalation via threshold array for easy tuning

### Critical Pitfalls

Research identified three critical pitfalls that will break the app if not addressed from day one.

1. **Shared IP rate limit exhaustion** — GitHub API's 60 req/hour limit is per IP address, not per user. Corporate NATs, VPNs, universities share the limit collectively. Without caching, the app stops working for all users on that IP for an hour. **Solution:** Implement localStorage caching with 1-4 hour TTL in Phase 1; show cached data with "last updated" timestamp when API fails.

2. **fetch() silent failures on HTTP errors** — JavaScript's fetch() only rejects on network failures, not HTTP status codes (403, 404, 429). Code expecting `.catch()` to handle rate limits will miss them entirely. **Solution:** Always check `response.ok` explicitly before parsing JSON; handle 403/429 status codes specifically to show meaningful error states.

3. **Timezone-sensitive day calculation** — GitHub's `published_at` is ISO 8601 UTC. Naive millisecond division gives different day counts depending on user timezone and time of day. **Solution:** Normalize both dates to UTC midnight for calendar day comparison using `Date.UTC()`.

**Moderate pitfalls:**
- No loading state: blank UI during fetch confuses users on slow connections
- Cache without expiration: stale data persists forever, wrong day counts after new release
- Hardcoded repository path: maintenance burden when scattered across codebase

**Minor pitfalls:**
- "No releases" edge case (404 response), missing `rel="noopener"` on external links, construction sign CSS clipping on mobile

## Implications for Roadmap

Based on research, the natural phase structure follows technical dependencies and risk mitigation priorities.

### Phase 1: Core Display & API Integration
**Rationale:** The three critical pitfalls (rate limits, fetch errors, date calculation) must be solved in the foundation. Caching cannot be bolted on later — it must be designed into the architecture. The construction sign visual is the brand identity and should ship atomically with functionality.

**Delivers:** Working single-page app that fetches GitHub release data, displays accurate day count, shows construction sign aesthetic, handles errors gracefully, caches responses.

**Addresses features:**
- Accurate day count (table stakes)
- Auto-fetch release data (table stakes)
- Construction sign visual (differentiator)
- Basic responsive layout (table stakes)
- Last release version/date display (differentiator)

**Avoids pitfalls:**
- Implement caching with TTL from start (Pitfall 1: rate limits)
- Check `response.ok` explicitly (Pitfall 2: silent HTTP errors)
- Normalize dates to UTC calendar days (Pitfall 3: timezone sensitivity)
- Three-state UI: loading/success/error (Pitfall 4: no loading state)
- Define config constants for repo path (Pitfall 6: hardcoded values)

**Stack elements:**
- HTML5 structure with semantic elements
- CSS3 for construction sign (yellow/black, industrial fonts, responsive grid)
- JavaScript ES2022 with Fetch API
- localStorage for caching

### Phase 2: Snark Escalation
**Rationale:** The personality layer (snark messages) is the key differentiator but depends on Phase 1's day calculation. Message tiers can be developed independently once the core display works. This is pure content work, not technical complexity.

**Delivers:** 4-6 escalating message tiers based on day count thresholds, "Day 0" celebration state, refined tone for each tier.

**Addresses features:**
- Escalating snark messages (differentiator)
- Contextual message tiers (differentiator)
- "Day 0" celebration state (differentiator)

**Uses architecture:**
- Snark selector function with threshold array pattern from ARCHITECTURE.md
- Pure function design makes message tuning easy (input day count, output message)

**Avoids pitfalls:**
- None specific — this is content work, not technical risk

### Phase 3: Polish & Enhancements
**Rationale:** Dark mode, animations, and social optimization are valuable but not MVP-blocking. These can be added incrementally after core functionality is validated.

**Delivers:** Dark mode toggle, subtle microinteractions, optimized social card meta tags, mobile refinements.

**Addresses features:**
- Dark mode (differentiator)
- Subtle animations (deferred)
- Shareable/screenshot-friendly (differentiator)

**Avoids pitfalls:**
- Test at 320px width minimum (Pitfall 9: mobile clipping)
- Use `rel="noopener noreferrer"` on external links (Pitfall 8: security)

### Phase Ordering Rationale

- **Phase 1 first because:** The three critical pitfalls are architectural — caching, error handling, date calculation must be correct from the start. Retrofitting caching after the fact is painful. The construction sign visual is the product identity and should ship together with functionality.

- **Phase 2 second because:** Snark messages depend on working day calculation but are pure content work. This can happen in parallel with Phase 1 development if needed (threshold array structure is defined early).

- **Phase 3 last because:** Dark mode and animations are polish. They add value but aren't blocking for launch. Social card optimization needs the visual design settled first.

- **No backend needed:** GitHub API is the source of truth. Client-side fetch with caching eliminates server complexity, deployment is just "push to GitHub Pages."

### Research Flags

Phases with standard patterns (no additional research needed):
- **Phase 1:** Well-documented patterns — Fetch API, localStorage caching, DOM manipulation are all standard web platform features with comprehensive MDN docs
- **Phase 2:** Content work, no technical unknowns
- **Phase 3:** CSS features (dark mode, animations) have established patterns

No phases require `/gsd:research-phase` — the project uses only standard web platform features with high-quality official documentation. The research here is comprehensive for all phases.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | All recommendations verified with official documentation (GitHub REST API docs, MDN for Fetch/localStorage). Browser support statistics from caniuse.com. Zero speculation. |
| Features | HIGH | Feature expectations based on competitive analysis of counter apps and novelty sites with user reviews. Construction sign format is established meme template. |
| Architecture | HIGH | Three-layer client-side architecture is textbook pattern for simple SPAs. GitHub API specifics verified in official docs (CORS, rate limits, response format). |
| Pitfalls | HIGH | Critical pitfalls verified in GitHub official documentation (rate limits, CORS) and MDN (fetch() behavior, Date handling). Community reports confirm shared IP rate limit issues. |

**Overall confidence:** HIGH

All research conclusions are backed by official sources (GitHub REST API docs, MDN) or verifiable competitive analysis. No assumptions about undocumented behavior. The technology choices are deliberate simplicity, not compromises.

### Gaps to Address

Only one minor gap identified:

- **Social card meta tags:** Optimal OpenGraph/Twitter card dimensions for construction sign screenshot format. This is Phase 3 work and can be determined experimentally (share link on Slack/Twitter, inspect what renders well). Not blocking for launch.

No gaps in core functionality, architecture, or risk mitigation.

## Sources

### Primary (HIGH confidence)
- [GitHub REST API - Releases Endpoint](https://docs.github.com/en/rest/releases/releases) — Verified endpoint, response format, published_at field
- [GitHub REST API - Rate Limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) — Verified 60 req/hr unauthenticated, per-IP limit
- [GitHub REST API - CORS Support](https://docs.github.com/en/rest/using-the-rest-api/using-cors-and-jsonp-to-make-cross-origin-requests) — Verified CORS headers for browser requests
- [MDN - Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) — Canonical Fetch documentation, error handling behavior
- [MDN - Client-side Storage](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Client-side_web_APIs/Client-side_storage) — localStorage patterns and best practices

### Secondary (MEDIUM confidence)
- [Frontend Masters - Modern CSS 2025](https://frontendmasters.com/blog/what-you-need-to-know-about-modern-css-2025-edition/) — CSS feature overview, browser support
- [Days Since: Quit Habit Tracker - App Store](https://apps.apple.com/us/app/days-since-quit-habit-tracker/id1445348921) — User reviews on engaging features for counter apps
- [18 Best Countdown Apps Of 2026 - RankRed](https://www.rankred.com/best-countdown-apps/) — Counter app market landscape
- [Patterns.dev - JavaScript Design Patterns](https://www.patterns.dev/) — Client-side architecture patterns
- [web.dev - Fetch API Error Handling](https://web.dev/fetch-api-error-handling/) — fetch() error handling patterns

### Tertiary (LOW confidence, informational only)
- [Edit.org - Days Since Accident Signs](https://edit.org/blog/days-since-accident-signs) — Construction sign design templates (visual inspiration)
- [404 Error Page Examples - AliDropship](https://alidropship.com/404-page-best-funny-smart-examples/) — Humor in tech UX (tone reference)

---
*Research completed: 2026-01-23*
*Ready for roadmap: yes*
