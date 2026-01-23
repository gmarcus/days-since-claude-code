# Milestone v1: MVP

**Status:** SHIPPED 2026-01-23
**Phases:** 1-2
**Total Plans:** 5

## Overview

This roadmap delivered a single-page novelty web app that displays days since the last Claude Code release with escalating snark messages. Phase 1 established the complete technical foundation including GitHub API integration, caching, and construction sign styling. Phase 2 added the personality layer with tiered snark messages that escalate based on day count.

## Phases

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

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Core Display & API | 4/4 | Complete | 2026-01-23 |
| 2. Snark System | 1/1 | Complete | 2026-01-23 |

---

## Milestone Summary

**Key Decisions:**
- GitHub API over npm registry — more reliable, includes release dates directly
- No framework — single page doesn't warrant React/Vue complexity
- 5-minute cache TTL — balance between freshness and rate limits
- UTC midnight normalization — consistent day counts across timezones
- 6 snark tiers — exceeds minimum 4, allows nuanced escalation
- Construction-themed error messages — maintains aesthetic throughout

**Issues Resolved:**
- Initial color scheme was orange/white, changed to yellow/black for authentic construction sign look
- Day label text unreadable against black stripes, fixed with text-shadow halo

**Issues Deferred:**
- None

**Technical Debt Incurred:**
- None

---

*For current project status, see .planning/MILESTONES.md*
*Archived: 2026-01-23*
