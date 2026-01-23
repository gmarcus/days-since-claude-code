# Claude Code Release Tracker

## What This Is

A single-page web app that displays how many days have passed since the last Claude Code release, styled like a construction site safety sign. It fetches release data from GitHub and shows a snarky message that escalates in drama as the days pile up.

## Core Value

Show the day count with personality — the number and the snark are the whole point.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Fetch latest Claude Code release date from GitHub API
- [ ] Calculate and display days since last release
- [ ] Industrial safety sign styling (yellow/black aesthetic)
- [ ] Random snarky message that scales with time decay
- [ ] Single page, no navigation needed

### Out of Scope

- Release history or changelog — just the current count
- Version number display — just days
- Notifications or alerts — passive display only
- User accounts or persistence — stateless page load

## Context

- Claude Code releases are published to GitHub at anthropics/claude-code
- The GitHub releases API is public and doesn't require authentication for basic access
- The humor comes from the construction site "days without incident" sign format

## Constraints

- **Tech stack**: Simple HTML/CSS/JS — no framework needed for a single page
- **Data source**: GitHub releases API (anthropics/claude-code)
- **Hosting**: Static files only, deployable anywhere

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| GitHub API over npm registry | More reliable, includes release dates directly | — Pending |
| No framework | Single page doesn't warrant React/Vue complexity | — Pending |

---
*Last updated: 2026-01-23 after initialization*
