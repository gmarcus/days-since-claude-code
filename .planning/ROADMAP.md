# Roadmap: Claude Code Release Tracker

## Overview

This roadmap delivers a single-page novelty web app that displays days since the last Claude Code release with escalating snark messages. Phase 1 establishes the complete technical foundation including GitHub API integration, caching, and construction sign styling. Phase 2 adds the personality layer with tiered snark messages that escalate based on day count.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: Core Display & API** - Working day counter with construction sign styling and GitHub API integration
- [x] **Phase 2: Snark System** - Escalating personality messages based on day count thresholds

## Phase Details

### Phase 1: Core Display & API
**Goal**: User can view accurate day count since last Claude Code release in a construction sign styled page
**Depends on**: Nothing (first phase)
**Requirements**: DISP-01, DISP-02, DISP-03, DISP-04, DATA-01, DATA-02, DATA-03, DATA-04
**Success Criteria** (what must be TRUE):
  1. User sees large, prominent day count number immediately upon page load
  2. Page displays yellow/black industrial construction sign aesthetic
  3. Page renders correctly on both mobile (320px+) and desktop viewports
  4. User sees loading indicator while release data is being fetched
  5. Page shows graceful error message when GitHub API fails or is rate-limited
  6. Day count reflects actual days since last release (UTC normalized)
  7. Repeat visits within cache TTL do not trigger additional API calls
**Plans**: 4 plans

Plans:
- [x] 01-01-PLAN.md - HTML/CSS foundation with construction sign styling
- [x] 01-02-PLAN.md - JavaScript data layer with GitHub API integration
- [x] 01-03-PLAN.md - Gap closure: Fix color scheme to yellow/black
- [x] 01-04-PLAN.md - Gap closure: Fix text contrast for day-label

### Phase 2: Snark System
**Goal**: User experiences escalating personality through snark messages that match the day count
**Depends on**: Phase 1
**Requirements**: DISP-05, DISP-06
**Success Criteria** (what must be TRUE):
  1. User sees a snark message that matches the current day count tier
  2. Message tone escalates appropriately across at least 4 tiers (calm -> concerned -> worried -> panic)
  3. Day 0-3 shows celebratory/calm messaging
  4. Day 15+ shows increasingly dramatic/panicked messaging
**Plans**: 1 plan

Plans:
- [x] 02-01-PLAN.md - Snark tier system with message rotation and visual escalation

## Progress

**Execution Order:**
Phases execute in numeric order: 1 -> 2

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Core Display & API | 4/4 | ✓ Complete | 2026-01-23 |
| 2. Snark System | 1/1 | ✓ Complete | 2026-01-23 |

---
*Roadmap created: 2026-01-23*
*Last updated: 2026-01-23 — Phase 2 complete, milestone complete*
