# Domain Pitfalls

**Domain:** Single-page app fetching GitHub releases API
**Researched:** 2026-01-23
**Confidence:** HIGH (verified with GitHub official docs)

---

## Critical Pitfalls

Mistakes that cause the app to break entirely or deliver wrong information.

### Pitfall 1: Shared IP Rate Limit Exhaustion

**What goes wrong:** Unauthenticated GitHub API requests are limited to **60 requests per hour per IP address**. Users behind NAT, corporate networks, VPNs, or shared hosting hit this limit collectively. Your app stops working for all users on that IP.

**Why it happens:** Developers test from their home IP, see 60 requests/hour, and assume that's per-user. It's not. It's per-IP. A university with 10,000 students behind one NAT gateway shares those 60 requests.

**Consequences:**
- App shows error state or stale data for hours
- Users blame your app when the issue is shared infrastructure
- No way to fix without authentication

**Warning signs (detect early):**
- Testing only from single IP/location
- No caching strategy implemented
- Assuming "60/hour is plenty for this use case"

**Prevention:**
1. **Cache aggressively** - The release date changes rarely; cache for 1-4 hours minimum
2. **Implement graceful degradation** - Show cached data with "last updated" timestamp when API fails
3. **Consider authentication** - A GitHub token gives 5,000 requests/hour (but requires backend or exposing token)

**Phase to address:** Phase 1 (Core architecture) - Caching must be designed in, not bolted on.

**Source:** [GitHub Rate Limits Documentation](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)

---

### Pitfall 2: fetch() Silent Failures on HTTP Errors

**What goes wrong:** JavaScript's `fetch()` does not reject on HTTP error status codes (403, 404, 429). Code that assumes `.catch()` handles API errors misses rate limits and auth failures entirely.

**Why it happens:** `fetch()` only rejects on network failures. A 403 rate limit response is a successful HTTP response - it resolves the promise. Developers coming from axios or jQuery expect rejection on 4xx/5xx.

**Consequences:**
- Rate limit hit: code tries to parse error response as JSON, crashes
- App shows "undefined" or blank instead of meaningful error
- No user feedback when API actually fails

**Warning signs (detect early):**
- Using `fetch().then().catch()` without checking `response.ok`
- No explicit handling for 403/429 status codes
- Error handling only in `.catch()` block

**Prevention:**
```javascript
// WRONG - misses HTTP errors
fetch(url).then(r => r.json()).catch(e => showError(e));

// RIGHT - explicitly check response.ok
const response = await fetch(url);
if (!response.ok) {
  if (response.status === 403 || response.status === 429) {
    // Rate limited - show cached data or retry later
  }
  throw new Error(`HTTP ${response.status}`);
}
const data = await response.json();
```

**Phase to address:** Phase 1 (Core fetch logic) - Error handling must be correct from the start.

**Source:** [web.dev - Fetch API Error Handling](https://web.dev/fetch-api-error-handling/)

---

### Pitfall 3: Calculating "Days Since" Incorrectly

**What goes wrong:** GitHub's `published_at` timestamp is ISO 8601 UTC. Naive date subtraction gives wrong day counts depending on user timezone and time of day. A release at 11pm UTC shows "0 days" for some users and "1 day" for others.

**Why it happens:** JavaScript `Date` objects are timezone-aware but developers often compare them naively. `Date.now() - new Date(published_at)` gives milliseconds, but dividing by 86400000 doesn't account for local midnight boundaries.

**Consequences:**
- Day count flickers between values at certain times
- Different users see different numbers simultaneously
- Core value proposition (the day count) is unreliable

**Warning signs (detect early):**
- Using simple millisecond division for day calculation
- Not considering what "a day" means (calendar day vs 24-hour period)
- Testing only at convenient times (not near midnight)

**Prevention:**
```javascript
// Decide on consistent definition: calendar days in UTC
function daysSince(isoTimestamp) {
  const releaseDate = new Date(isoTimestamp);
  const now = new Date();

  // Normalize both to UTC midnight for calendar day comparison
  const releaseDay = Date.UTC(releaseDate.getUTCFullYear(), releaseDate.getUTCMonth(), releaseDate.getUTCDate());
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());

  return Math.floor((today - releaseDay) / (24 * 60 * 60 * 1000));
}
```

**Phase to address:** Phase 1 (Core logic) - This is the main feature; get it right first.

---

## Moderate Pitfalls

Mistakes that cause poor UX or require refactoring.

### Pitfall 4: No Loading State

**What goes wrong:** App shows blank/broken UI while fetch is in progress. On slow connections or when API is slow, users see nothing for 2-5 seconds.

**Why it happens:** Developers on fast connections see instant results. They skip loading state implementation because "it works for me."

**Consequences:**
- Users think app is broken
- No visual feedback that something is happening
- Layout shift when content loads

**Warning signs (detect early):**
- Testing only on fast connections
- No loading state variable in code
- Content "pops in" instead of appearing gracefully

**Prevention:**
1. Always implement three states: loading, success, error
2. Show skeleton or "Checking release date..." immediately
3. Test on throttled connections (Chrome DevTools > Network > Slow 3G)

**Phase to address:** Phase 1 (UI structure) - Must be part of initial component structure.

---

### Pitfall 5: Cache Never Invalidates

**What goes wrong:** localStorage cache has no expiration. Users see stale day counts forever. Or worse: cache key includes old URL, so changing API endpoint creates parallel stale entries.

**Why it happens:** Initial implementation caches data but forgets to add TTL. Works great until GitHub releases something new and users still see old data.

**Consequences:**
- Day count is wrong until user clears browser data
- Multiple cache entries accumulate over time
- No way for user to force refresh

**Warning signs (detect early):**
- Cache set without timestamp
- No TTL or expiration check on cache read
- No cache-busting mechanism for new versions

**Prevention:**
```javascript
const CACHE_KEY = 'gh_release_cache';
const CACHE_TTL = 4 * 60 * 60 * 1000; // 4 hours

function setCache(data) {
  localStorage.setItem(CACHE_KEY, JSON.stringify({
    data,
    timestamp: Date.now()
  }));
}

function getCache() {
  const cached = localStorage.getItem(CACHE_KEY);
  if (!cached) return null;

  const { data, timestamp } = JSON.parse(cached);
  if (Date.now() - timestamp > CACHE_TTL) {
    localStorage.removeItem(CACHE_KEY);
    return null;
  }
  return data;
}
```

**Phase to address:** Phase 1 (Caching) - Design cache with TTL from the start.

---

### Pitfall 6: Hardcoded Repository Path

**What goes wrong:** API URL has `anthropics/claude-code` hardcoded in multiple places. When testing or if repo changes, must find-and-replace across codebase.

**Why it happens:** Seems simple at first - "it's just one URL." Then it appears in the fetch call, error messages, attribution, tests...

**Consequences:**
- Inconsistent updates when changing repo
- Typos in one location cause silent failures
- Hard to test with different repos

**Warning signs (detect early):**
- Same string appears in multiple places
- No configuration file or constants

**Prevention:**
```javascript
// config.js
const CONFIG = {
  owner: 'anthropics',
  repo: 'claude-code',
  get apiUrl() {
    return `https://api.github.com/repos/${this.owner}/${this.repo}/releases/latest`;
  }
};
```

**Phase to address:** Phase 1 (Setup) - Define config structure before writing fetch code.

---

## Minor Pitfalls

Mistakes that cause annoyance but are fixable.

### Pitfall 7: Not Handling "No Releases" Edge Case

**What goes wrong:** API returns 404 if repository has no releases, or returns empty array for `/releases` endpoint. Code crashes trying to access `releases[0].published_at`.

**Prevention:** Check for 404 specifically and show appropriate message ("No releases yet").

**Phase to address:** Phase 1 (Error handling).

---

### Pitfall 8: Forgetting rel="noopener" on External Links

**What goes wrong:** Link to GitHub release without `rel="noopener noreferrer"` creates security/performance issues (tabnapping vulnerability, linked page gets access to window.opener).

**Prevention:** Always use `rel="noopener noreferrer"` on external links or use `target="_blank"` with modern browsers that handle this automatically.

**Phase to address:** Phase 2 (Polish).

---

### Pitfall 9: CSS Construction Sign Gets Clipped on Mobile

**What goes wrong:** Fixed-width "construction sign" design clips or overflows on narrow mobile screens. Yellow stripes or text become illegible.

**Prevention:** Use relative units (vw, %) for sign dimensions. Test at 320px width minimum. Consider responsive breakpoints for font sizes.

**Phase to address:** Phase 2 (Responsive design).

---

## Phase-Specific Warnings

| Phase Topic | Likely Pitfall | Mitigation |
|-------------|---------------|------------|
| Core fetch logic | Silent HTTP error failures | Check `response.ok` explicitly |
| Day calculation | Timezone edge cases | Use UTC calendar days |
| Caching | No expiration, stale data | Implement TTL from start |
| Loading states | Blank during fetch | Three-state UI (loading/success/error) |
| Error display | Cryptic messages | Human-readable error states |
| Mobile styling | Sign overflow | Test at 320px early |
| External links | Security vuln | `rel="noopener"` on all external links |

---

## Sources

- [GitHub REST API Rate Limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)
- [GitHub REST API Best Practices](https://docs.github.com/en/rest/using-the-rest-api/best-practices-for-using-the-rest-api)
- [web.dev - Fetch API Error Handling](https://web.dev/fetch-api-error-handling/)
- [MDN - Client-side Storage](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Client-side_web_APIs/Client-side_storage)
- [GitHub Community - Rate Limit Discussion](https://github.com/orgs/community/discussions/59458)
- [GitHub Changelog - Updated Rate Limits](https://github.blog/changelog/2025-05-08-updated-rate-limits-for-unauthenticated-requests/)
