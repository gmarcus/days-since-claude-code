# Roadmap: Claude Code Release Tracker

## Milestones

- [x] **v1 MVP** - Phases 1-2 (shipped 2026-01-23)
- [x] **v1.1 UI Refresh** - Phases 3-4 (shipped 2026-01-26)

## Phases

<details>
<summary>v1 MVP (Phases 1-2) - SHIPPED 2026-01-23</summary>

### Phase 1: Foundation
**Goal**: Core page with GitHub API integration and day count display
**Plans**: 3 plans

Plans:
- [x] 01-01: Project scaffolding and HTML structure
- [x] 01-02: GitHub API integration and day calculation
- [x] 01-03: Construction sign styling and urgency colors

### Phase 2: Snark System
**Goal**: Escalating snark messages tied to day count tiers
**Plans**: 2 plans

Plans:
- [x] 02-01: Snark message content and tier logic
- [x] 02-02: Visual escalation styling per tier

</details>

### v1.1 UI Refresh (In Progress)

**Milestone Goal:** Restructure the layout from floating text on stripes to a centered sign-shaped card, matching the target mockup.

#### Phase 3: Card Layout and Typography
**Goal**: Users see a structured sign card with clear text hierarchy instead of floating text on stripes
**Depends on**: Phase 2 (existing v1 codebase)
**Requirements**: LAYOUT-01, LAYOUT-02, LAYOUT-03, TYPE-01, TYPE-02, TYPE-03
**Success Criteria** (what must be TRUE):
  1. A yellow panel is visually centered on the page over a diagonal striped background
  2. The day count number appears inside a distinct white bordered rectangle on the yellow panel
  3. Diagonal stripes fill the full page behind the yellow panel as a background frame
  4. Text below the number card reads "DAYS" (large bold), then "SINCE LAST" (medium bold), then "CLAUDE CODE RELEASE" (medium bold) in clear descending hierarchy
**Plans**: 1 plan

Plans:
- [x] 03-01: Card layout restructuring with yellow panel, number card, and text hierarchy

#### Phase 4: Visual Polish
**Goal**: The sign card has complete styling with snark presentation, urgency colors, and responsive behavior
**Depends on**: Phase 3
**Requirements**: STYLE-01, STYLE-02, STYLE-03
**Success Criteria** (what must be TRUE):
  1. The snark message appears at the bottom of the yellow panel in italic text with quotation marks
  2. The day count number inside the white card changes color based on urgency tier (green/yellow/red)
  3. The layout renders correctly on both mobile and desktop viewports without breaking
**Plans**: 1 plan

Plans:
- [x] 04-01: Snark handwritten font, urgency colors, and responsive polish

## Progress

**Execution Order:** Phase 3 -> Phase 4

| Phase | Milestone | Plans Complete | Status | Completed |
|-------|-----------|----------------|--------|-----------|
| 1. Foundation | v1 | 3/3 | Complete | 2026-01-23 |
| 2. Snark System | v1 | 2/2 | Complete | 2026-01-23 |
| 3. Card Layout and Typography | v1.1 | 1/1 | Complete | 2026-01-26 |
| 4. Visual Polish | v1.1 | 1/1 | Complete | 2026-01-26 |
