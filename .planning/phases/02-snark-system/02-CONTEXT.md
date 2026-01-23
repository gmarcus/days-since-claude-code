# Phase 2: Snark System - Context

**Gathered:** 2026-01-23
**Status:** Ready for planning

<domain>
## Phase Boundary

Escalating personality messages that respond to the day count since last release. Users see snark below the day number that changes tone based on how long it's been. The day count display and GitHub API integration already exist (Phase 1).

</domain>

<decisions>
## Implementation Decisions

### Message tone & voice
- Tech worker gallows humor — "This is fine" energy, developer-centric sarcasm
- Full meltdown permitted at high day counts — ALL CAPS, excessive punctuation, absurd catastrophizing allowed
- Lean into developer culture references — sprints, tech debt, "just ship it", etc.
- Construction puns that reference engineering realities — "Under construction since...", worker break jokes, etc.

### Tier thresholds
- 5-6 escalation tiers total
- First escalation at day 2 — very short grace period
- Full panic mode activates at day 14+
- Day 0 (release day): calm/satisfied, not over-the-top celebratory — "Fresh release. All is well." energy

### Message variety
- 5-9 different messages per tier — solid variety for repeat visitors
- Selection: rotate on visit using localStorage — returning visitors cycle through messages
- Procedural escalation for day 30+ — messages can include the actual day number for extra drama ("Day 47 and counting...")
- Dynamic day count insertion only in high tiers — low tiers generic, high tiers include the scary number

### Visual presentation
- Snark message appears below the day count — number stays hero, snark is supporting text
- Escalating visual treatment by tier — higher urgency = bolder styling
- Color shift to red at panic tiers — warning colors intensify
- Construction sign stripes stay constant yellow/black — only text styling responds to urgency

### Claude's Discretion
- Exact tier boundaries between day 2 and day 14
- Specific message content within tone guidelines
- Typography scaling at different tiers
- localStorage key naming and rotation logic

</decisions>

<specifics>
## Specific Ideas

- Construction puns that acknowledge engineering realities (not just generic construction jokes)
- "This is fine" burning room energy for mid-tier panic
- Developer culture authenticity — references that actual engineers would find funny
- At extreme day counts (30+), the number itself becomes part of the message drama

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 02-snark-system*
*Context gathered: 2026-01-23*
