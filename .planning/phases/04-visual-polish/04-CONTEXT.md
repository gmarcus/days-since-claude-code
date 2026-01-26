# Phase 4: Visual Polish - Context

**Gathered:** 2026-01-26
**Status:** Ready for planning

<domain>
## Phase Boundary

Complete styling of the sign card with snark message presentation, urgency tier colors on the day count, and responsive behavior across all viewports. The card layout and text hierarchy already exist from Phase 3 — this phase adds the finishing visual layer.

</domain>

<decisions>
## Implementation Decisions

### Snark presentation
- Snark message positioned at the bottom of the yellow panel, below the text hierarchy (DAYS / SINCE LAST / CLAUDE CODE RELEASE)
- Handwritten-feel font style to contrast the industrial sign aesthetic — a script or casual handwritten typeface
- Prominent section — the snark gets its own noticeable visual area, not a tiny afterthought
- Wrapped in curly quotation marks
- Separator/container between snark and label text: Claude's discretion (divider line, background area, or spacing — whatever works best with the handwritten style)

### Responsive behavior
- Equal priority for mobile and desktop — both must look intentional, not adapted
- Fluid scaling using clamp() or similar — no hard jumps between layouts
- Card stays contained with generous padding on mobile, never edge-to-edge
- Must look good across the full range: small phones (~320px) through ultrawide monitors
- Phase 3 established min-height 80vh for mobile panel — preserve that foundation

### Claude's Discretion
- Urgency color mapping (green/yellow/red cutoffs and application — success criteria says it must exist, details are implementation)
- Separator style between snark and label text
- Specific handwritten font choice
- Shadow, border, and finishing details on the sign card
- Exact clamp() values and scaling ratios

</decisions>

<specifics>
## Specific Ideas

- Handwritten font for snark creates a "someone scribbled this on the sign" feel — personality contrast against the structured construction sign
- The snark section should feel prominent enough to read and enjoy, not hidden away

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 04-visual-polish*
*Context gathered: 2026-01-26*
