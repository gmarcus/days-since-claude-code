# Requirements Archive: v1 MVP

**Archived:** 2026-01-23
**Status:** SHIPPED

This is the archived requirements specification for v1.
For current requirements, see `.planning/REQUIREMENTS.md` (created for next milestone).

---

# Requirements: Claude Code Release Tracker

**Defined:** 2026-01-23
**Core Value:** Show the day count with personality — the number and the snark are the whole point.

## v1 Requirements

### Display

- [x] **DISP-01**: Page shows day count as large, prominent number
- [x] **DISP-02**: Construction sign styling with yellow/black industrial aesthetic
- [x] **DISP-03**: Responsive layout that works on mobile and desktop
- [x] **DISP-04**: Loading state displayed while fetching release data
- [x] **DISP-05**: Escalating snark message that changes based on days elapsed
- [x] **DISP-06**: At least 4 snark tiers (e.g., 0-3 days calm, 4-7 concerned, 8-14 worried, 15+ panic)

### Data

- [x] **DATA-01**: Fetch latest release from GitHub API (anthropics/claude-code)
- [x] **DATA-02**: Calculate days since release using UTC normalization
- [x] **DATA-03**: Cache response in localStorage with TTL to avoid rate limits
- [x] **DATA-04**: Graceful error state when API fails or is rate-limited

## v2 Requirements

### Enhancements

- **ENH-01**: Display release version number and date as secondary info
- **ENH-02**: Dark mode support
- **ENH-03**: Subtle animations on load or counter update
- **ENH-04**: Social card meta tags for sharing

## Out of Scope

| Feature | Reason |
|---------|--------|
| Release history/changelog | Just the current count, not a changelog viewer |
| Notifications/alerts | Passive display only |
| User accounts | Stateless page, no persistence beyond cache |
| Multiple repo tracking | Single-purpose for Claude Code only |
| Server-side rendering | Static files, client-side fetch is sufficient |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| DISP-01 | Phase 1 | Complete |
| DISP-02 | Phase 1 | Complete |
| DISP-03 | Phase 1 | Complete |
| DISP-04 | Phase 1 | Complete |
| DISP-05 | Phase 2 | Complete |
| DISP-06 | Phase 2 | Complete |
| DATA-01 | Phase 1 | Complete |
| DATA-02 | Phase 1 | Complete |
| DATA-03 | Phase 1 | Complete |
| DATA-04 | Phase 1 | Complete |

**Coverage:**
- v1 requirements: 10 total
- Mapped to phases: 10
- Unmapped: 0

---

## Milestone Summary

**Shipped:** 10 of 10 v1 requirements

**Adjusted:** None — all requirements implemented as specified

**Dropped:** None

**Notes:**
- DISP-02 initially implemented with orange/white, adjusted to yellow/black via gap closure plan
- DISP-06 exceeded minimum (6 tiers implemented vs 4 required)

---
*Archived: 2026-01-23 as part of v1 milestone completion*
