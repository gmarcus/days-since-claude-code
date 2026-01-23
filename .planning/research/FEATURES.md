# Feature Landscape

**Domain:** Days-since counter / Release tracker (single-page novelty web app)
**Researched:** 2026-01-23
**Confidence:** HIGH (well-established patterns in counter apps and novelty sites)

## Table Stakes

Features users expect. Missing = product feels incomplete or broken.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| **Accurate day count** | Core value proposition - the number IS the product | Low | Must calculate correctly from last release date to now |
| **Auto-fetch release data** | Users expect current data without manual intervention | Low | GitHub REST API `/releases/latest` is simple, no auth required for public repos |
| **Instant load** | Single-purpose sites must be snappy; slow load kills the joke | Low | Static content + one API call; aim for <1s |
| **Mobile responsive** | Users will share links; recipients view on any device | Low | Simple layout makes this trivial |
| **Clear visual hierarchy** | The number must dominate; instant comprehension | Low | Construction sign aesthetic naturally provides this |
| **Readable at a glance** | One-purpose sites succeed by answering ONE question instantly | Low | Big number, supporting context, done |

## Differentiators

Features that set product apart. Not expected, but create delight.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| **Escalating snark messages** | The personality makes it memorable; plain counters are forgettable | Medium | Requires curated message tiers based on day count thresholds |
| **Construction sign aesthetic** | Distinctive visual identity; meme-ready screenshot format | Medium | Industrial fonts, safety colors (yellow/black), weathered textures |
| **Contextual message tiers** | Drama escalation keeps users checking back (0-3 days: calm, 30+ days: panic mode) | Medium | 4-6 tiers with distinct tone shifts |
| **Shareable/screenshot-friendly** | Social spread is primary growth vector for novelty sites | Low | Ensure layout captures well in social card previews |
| **Dark mode** | 2026 users expect the choice; reduces eye strain for dev audience | Low | CSS custom properties make this trivial |
| **Subtle animations** | Microinteractions (number flip, sign wobble) add polish without slowing load | Low-Med | Keep lightweight; no gratuitous motion |
| **"Reset" celebration state** | Special state for day 0 (fresh release) creates shareworthy moment | Low | Different message/visual when count is 0-1 |
| **Last release info** | Show version number and date for context | Low | Already available from GitHub API response |

## Anti-Features

Features to explicitly NOT build. Common mistakes in this domain.

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| **User accounts / login** | Kills simplicity; no personalization needed for shared joke | None - anonymous, stateless |
| **Multiple counters** | Scope creep; dilutes single-purpose clarity | One counter, one purpose, done |
| **Notifications / reminders** | Over-engineering a glance-and-laugh product | Let users bookmark or share instead |
| **Historical charts / graphs** | Analytics theater; not why users visit | Link to GitHub releases page if users want history |
| **Configuration options** | Every option is complexity debt; the aesthetic IS the product | Curated defaults only; dark mode toggle is the exception |
| **Comments / social features** | Community features require moderation; out of scope | Link to GitHub discussions if engagement wanted |
| **Push notifications** | Intrusive for joke content; browser permission friction | None |
| **PWA / installability** | Over-engineering; users visit occasionally, not daily | Standard web page; bookmarks work fine |
| **Heavy animations** | Performance tax; distraction from core content | Subtle microinteractions only |
| **Backend / database** | Unnecessary complexity; GitHub API is the source of truth | Client-side fetch only |
| **Excessive customization** | Every option dilutes the curated experience | Opinionated design choices baked in |

## Feature Dependencies

```
GitHub API fetch (table stakes)
    └── Day count calculation (table stakes)
         └── Message tier selection (differentiator)
              └── Snark message display (differentiator)

Construction sign visual (differentiator)
    └── Dark mode variant (differentiator)

Release info display (differentiator)
    └── Depends on: GitHub API fetch
```

**No complex dependencies.** This is a feature strength - everything can be built incrementally.

## MVP Recommendation

For MVP (v1.0), prioritize in order:

### Must Ship
1. **Day count calculation** - Core functionality
2. **GitHub API fetch** - Data source
3. **Construction sign visual** - The aesthetic IS the brand
4. **Basic responsive layout** - Mobile viewing is table stakes

### Should Ship (same phase if time permits)
5. **Escalating snark messages** - Key differentiator; 4-5 tiers minimum
6. **Last release version/date display** - Context for the number

### Defer to Post-MVP
- **Dark mode** - Nice-to-have polish
- **Animations** - Polish, not core
- **Social card optimization** - Can ship plain then enhance
- **"Day 0" celebration state** - Edge case polish

## Competitive Analysis Notes

### What makes counter apps engaging (from user reviews):
- **Simplicity**: "Quick startup, simple features, crisp design" - users explicitly praise apps that aren't "distractingly busy"
- **Visual satisfaction**: Lock screen widgets are "surprisingly motivating" - the number visible without friction
- **Emotional connection**: Counters that make users "feel proud" drive repeat visits

### What makes counter apps forgettable:
- Feature bloat requiring subscriptions
- Generic design without personality
- Slow load times
- Complex navigation for simple data

### Construction sign meme format success factors:
- Instantly recognizable format (cultural familiarity)
- Clean visual hierarchy (number dominates)
- Humor potential (resetting to 0 is inherently funny)
- Screenshot-friendly dimensions

## Snark Message Tier Strategy (Differentiator Detail)

The message escalation is the primary differentiator. Recommended tiers:

| Days | Tone | Example Direction |
|------|------|-------------------|
| 0 | Celebration | Fresh release! The sign resets! |
| 1-3 | Calm | Normal operations, mild humor |
| 4-7 | Curious | Starting to notice the gap |
| 8-14 | Concerned | Getting antsy, mild drama |
| 15-30 | Dramatic | Escalating concern, theatrical worry |
| 31+ | Full panic | Maximum snark, existential dread, comedic desperation |

**Key insight from copywriting research**: Unexpected twists elevate copy from good to memorable. The escalation itself IS the content strategy.

## Sources

- [Days Since: Quit Habit Tracker - App Store](https://apps.apple.com/us/app/days-since-quit-habit-tracker/id1445348921) - User reviews on engaging features
- [Day Counter & Tracker - Since App](https://www.since-app.com/) - Competitive app features
- [18 Best Countdown Apps Of 2026 - RankRed](https://www.rankred.com/best-countdown-apps/) - Market landscape
- [12 UI/UX Design Trends 2026 - Index.dev](https://www.index.dev/blog/ui-ux-design-trends) - Current UX expectations
- [Days Since Accident Signs - Edit.org](https://edit.org/blog/days-since-accident-signs) - Construction sign design templates
- [Seton Safety Scoreboards](https://www.seton.com/signs/message-boards/scoreboards.html) - Professional safety sign designs
- [404 Error Page Examples - AliDropship](https://alidropship.com/404-page-best-funny-smart-examples/) - Humor in tech UX
- [GitHub REST API - Releases](https://docs.github.com/en/rest/releases/releases) - Official API documentation
- [Humor in Copywriting - SweetFish Media](https://www.sweetfishmedia.com/blog/humor-in-copywriting) - Escalating humor techniques
