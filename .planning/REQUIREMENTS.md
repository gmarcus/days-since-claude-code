# Requirements: Claude Code Release Tracker

**Defined:** 2026-01-23
**Core Value:** Show the day count with personality — the number and the snark are the whole point.

## v1 Requirements

### Display

- [ ] **DISP-01**: Page shows day count as large, prominent number
- [ ] **DISP-02**: Construction sign styling with yellow/black industrial aesthetic
- [ ] **DISP-03**: Responsive layout that works on mobile and desktop
- [ ] **DISP-04**: Loading state displayed while fetching release data
- [ ] **DISP-05**: Escalating snark message that changes based on days elapsed
- [ ] **DISP-06**: At least 4 snark tiers (e.g., 0-3 days calm, 4-7 concerned, 8-14 worried, 15+ panic)

### Data

- [ ] **DATA-01**: Fetch latest release from GitHub API (anthropics/claude-code)
- [ ] **DATA-02**: Calculate days since release using UTC normalization
- [ ] **DATA-03**: Cache response in localStorage with TTL to avoid rate limits
- [ ] **DATA-04**: Graceful error state when API fails or is rate-limited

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
*Requirements defined: 2026-01-23*
*Last updated: 2026-01-23 — all v1 requirements complete*
