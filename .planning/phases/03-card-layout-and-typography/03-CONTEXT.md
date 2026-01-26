# Phase 3: Card Layout and Typography - Context

**Gathered:** 2026-01-26
**Status:** Ready for planning

<domain>
## Phase Boundary

Restructure the page layout from floating text on diagonal stripes to a centered sign-shaped card with clear text hierarchy. The yellow panel sits over a diagonal striped background. Day count appears in a white bordered rectangle. Text below follows a descending hierarchy: DAYS > SINCE LAST > CLAUDE CODE RELEASE. Snark presentation, urgency colors, and responsive polish are Phase 4.

</domain>

<decisions>
## Implementation Decisions

### Card proportions
- Medium panel — generous padding, takes up ~40-50% of viewport, prominent but clearly a card
- Fluid width with a max cap — scales with viewport but doesn't grow unbounded
- Roughly square aspect ratio on desktop; taller-than-wide on mobile breakpoint
- Sharp edges (90° corners) — industrial, authentic construction sign feel

### Number card styling
- Positioned near the top of the yellow panel, with text hierarchy below it
- Bold black border (3-4px) — stands out strongly, industrial feel
- Rounded corners on the white number card (contrasts with the sharp-edged yellow panel)
- Flat — no shadow or depth effects, clean graphic/printed sign aesthetic
- Slightly off-white/cream background — softer, more vintage sign feel against the yellow

### Text sizing and weight
- Day count number: large but balanced (48-64px range) — prominent without overwhelming the text below
- Construction stencil font style — authentic construction/warning sign aesthetic
- Tight text stack — minimal spacing between DAYS / SINCE LAST / CLAUDE CODE RELEASE, reads as one block
- Labels in uppercase (DAYS, SINCE LAST, CLAUDE CODE RELEASE); other text (e.g. future snark in Phase 4) in mixed case

### Claude's Discretion
- Exact max-width cap value
- Specific stencil font choice (web font or system fallback)
- Exact border-radius value for the white number card
- Stripe background details (angle, thickness, density) — user chose not to discuss this area
- Internal padding and spacing values
- Mobile breakpoint threshold

</decisions>

<specifics>
## Specific Ideas

- The white number card having rounded corners while the yellow panel has sharp edges creates a deliberate contrast — the number card is a distinct element "mounted" on the sign
- Off-white/cream for the number card gives a vintage sign quality rather than a sterile digital look
- The tight text stack should feel like a single visual unit — the way real construction signs stack text compactly

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 03-card-layout-and-typography*
*Context gathered: 2026-01-26*
