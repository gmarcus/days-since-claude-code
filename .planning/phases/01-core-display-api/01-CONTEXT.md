# Phase 1: Core Display & API - Context

**Gathered:** 2026-01-23
**Status:** Ready for planning

<domain>
## Phase Boundary

Working day counter with construction sign styling and GitHub API integration. User can view accurate day count since last Claude Code release in a construction-themed page. Snark messages are Phase 2.

</domain>

<decisions>
## Implementation Decisions

### Construction sign aesthetic
- Work zone barricade inspiration (orange barrels, striped barriers, roadwork feel)
- Colors and stripes only — no literal barrel/cone graphics
- Orange/white striping as the dominant visual language
- Stencil/industrial typography — the kind spray-painted on equipment at construction sites

### Day counter prominence
- Massive hero number — takes up most of the viewport, can't miss it
- Minimal label beneath (just "days" or similar)
- Color shifts with urgency — green at low counts, red/alarming at high counts
- This is Phase 1 foundation for Phase 2's snark system

### Loading & error states
- Error messages stay in character (snarky/construction-themed, e.g., "Under ACTUAL construction")
- No retry button — just show error, user refreshes if they want
- Rate limit treated as error (no stale data fallback)

### Mobile vs desktop layout
- Adapted for mobile — same elements but repositioned for vertical viewport
- Single screen on mobile — everything visible without scrolling
- Handle landscape orientation — adjust layout when phone is sideways
- Minimum supported width: 375px (standard modern phones)

### Claude's Discretion
- Loading indicator design (construction-themed spinner, skeleton, or clean approach)
- Weathered vs crisp surface feel — pick what looks best
- Animation on the number (entrance animation, pulse, or static)
- Exact typography choices within stencil/industrial family
- Specific breakpoints and responsive behavior details
- Color thresholds for urgency shifts

</decisions>

<specifics>
## Specific Ideas

- Work zone barricade aesthetic — think highway construction, not caution tape or warning diamonds
- Typography should feel like it was spray-painted on a crate or stenciled on equipment
- The number is THE thing — massive, unmissable, hero treatment

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 01-core-display-api*
*Context gathered: 2026-01-23*
