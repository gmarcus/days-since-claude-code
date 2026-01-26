# Requirements: Claude Code Release Tracker

**Defined:** 2026-01-26
**Core Value:** Show the day count with personality -- the number and the snark are the whole point.

## v1.1 Requirements

Requirements for the UI refresh milestone. Restructure layout to match sign-card mockup.

### Layout

- [ ] **LAYOUT-01**: Page displays a centered yellow panel over the diagonal striped background
- [ ] **LAYOUT-02**: Day count number sits inside a white bordered rectangle on the yellow panel
- [ ] **LAYOUT-03**: Diagonal stripes serve as full-page background/frame behind the yellow panel

### Typography

- [ ] **TYPE-01**: "DAYS" displayed as large bold text below the number card
- [ ] **TYPE-02**: "SINCE LAST" displayed as medium bold text below "DAYS"
- [ ] **TYPE-03**: "CLAUDE CODE RELEASE" displayed as medium bold text below "SINCE LAST"

### Styling

- [x] **STYLE-01**: Snark message displayed in handwritten font with quotation marks at bottom of yellow panel
- [x] **STYLE-02**: Day count number retains urgency color coding (green/yellow/red) inside white card
- [x] **STYLE-03**: Responsive layout maintained across mobile and desktop

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Enhancements

- **ENH-01**: Display release version number and date as secondary info
- **ENH-02**: Dark mode support
- **ENH-03**: Subtle animations on load or counter update
- **ENH-04**: Social card meta tags for sharing

## Out of Scope

| Feature | Reason |
|---------|--------|
| JavaScript logic changes | v1 logic (API, caching, snark tiers) unchanged -- CSS/HTML only |
| New snark messages | Content unchanged for this milestone |
| Dark mode | Deferred to v2 |
| Animations | Deferred to v2 |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| LAYOUT-01 | Phase 3 | Complete |
| LAYOUT-02 | Phase 3 | Complete |
| LAYOUT-03 | Phase 3 | Complete |
| TYPE-01 | Phase 3 | Complete |
| TYPE-02 | Phase 3 | Complete |
| TYPE-03 | Phase 3 | Complete |
| STYLE-01 | Phase 4 | Complete |
| STYLE-02 | Phase 4 | Complete |
| STYLE-03 | Phase 4 | Complete |

**Coverage:**
- v1.1 requirements: 9 total
- Mapped to phases: 9
- Unmapped: 0

---
*Requirements defined: 2026-01-26*
*Last updated: 2026-01-26 after roadmap creation*
