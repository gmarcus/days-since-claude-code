# Claude Code Release Tracker

## What This Is

A single-page web app that displays how many days have passed since the last Claude Code release, styled like a construction site safety sign. It fetches release data from GitHub and shows a snarky message that escalates in drama as the days pile up.

## Core Value

Show the day count with personality — the number and the snark are the whole point.

## Current State

**Version:** v1 MVP (shipped 2026-01-23)
**LOC:** 581 lines (HTML/CSS/JS)
**Tech Stack:** Vanilla HTML, CSS, JavaScript (no frameworks)

## Requirements

### Validated

- Fetch latest Claude Code release date from GitHub API — v1
- Calculate and display days since last release — v1
- Industrial safety sign styling (yellow/black aesthetic) — v1
- Random snarky message that scales with time decay — v1
- Single page, no navigation needed — v1
- Loading state while fetching — v1
- Responsive layout (mobile + desktop) — v1
- localStorage caching with TTL — v1
- Graceful error handling — v1
- 6-tier snark escalation system — v1

### Active

- [ ] Restructure layout into centered sign-shaped card over striped background
- [ ] Number displayed inside white bordered card on yellow panel
- [ ] Split label into "DAYS" / "SINCE LAST" / "CLAUDE CODE RELEASE" hierarchy
- [ ] Italic quoted snark message at bottom of yellow panel
- [ ] Retain urgency color coding (green/yellow/red) on number inside white card

### v2 Enhancements (Future)

- [ ] Display release version number and date as secondary info
- [ ] Dark mode support
- [ ] Subtle animations on load or counter update
- [ ] Social card meta tags for sharing

### Out of Scope

- Release history or changelog — just the current count
- Notifications or alerts — passive display only
- User accounts or persistence — stateless page load
- Multiple repo tracking — single-purpose for Claude Code only

## Current Milestone: v1.1 UI Refresh

**Goal:** Restructure the layout from floating text on stripes to a proper sign-shaped card, matching the target mockup.

**Target features:**
- Centered yellow panel over striped background
- White bordered card containing the day count number
- Clear text hierarchy: DAYS / SINCE LAST / CLAUDE CODE RELEASE
- Italic quoted snark message
- Urgency color coding preserved on number

## Context

- Claude Code releases are published to GitHub at anthropics/claude-code
- The GitHub releases API is public and doesn't require authentication for basic access
- The humor comes from the construction site "days without incident" sign format
- v1 shipped with full functionality — construction sign styling, day count, and snark system

## Constraints

- **Tech stack**: Simple HTML/CSS/JS — no framework needed for a single page
- **Data source**: GitHub releases API (anthropics/claude-code)
- **Hosting**: Static files only, deployable anywhere

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| GitHub API over npm registry | More reliable, includes release dates directly | ✓ Good |
| No framework | Single page doesn't warrant React/Vue complexity | ✓ Good |
| 5-minute cache TTL | Balance freshness vs rate limits (60 req/hour) | ✓ Good |
| UTC midnight normalization | Consistent day counts across timezones | ✓ Good |
| 6 snark tiers | More nuance than minimum 4 required | ✓ Good |
| Yellow/black color scheme | Authentic construction sign aesthetic | ✓ Good |
| Text-shadow for label contrast | Ensures readability on diagonal stripes | ✓ Good |

---
*Last updated: 2026-01-26 after v1.1 milestone start*
