# Technology Stack

**Project:** Claude Code Release Day Counter
**Researched:** 2026-01-23
**Overall Confidence:** HIGH

## Executive Summary

For a simple single-page web app that fetches GitHub release data and displays styled output, the recommended stack is **vanilla HTML/CSS/JavaScript with no build tools**. This is not a compromise - it's the correct choice. Modern CSS (2025) provides powerful native features that eliminate the need for preprocessors, and the Fetch API is fully mature for simple API calls.

The project constraints (single page, static files only, simple display) actively argue against frameworks. React, Vue, or Svelte would add complexity without benefit. The same applies to CSS frameworks like Tailwind - for a single page with a distinctive visual style (construction sign), custom CSS is faster to write and results in smaller files.

## Recommended Stack

### Core Technologies

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| HTML5 | Current | Page structure | Universal, semantic, zero build | HIGH |
| CSS3 | Current | Styling | Modern features (nesting, container queries, :has()) eliminate preprocessor need | HIGH |
| JavaScript ES2022+ | Current | Logic & API calls | Native modules, fetch API, async/await - no transpilation needed in 2025 browsers | HIGH |

### API Integration

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| Fetch API | Native | GitHub API calls | Built into all modern browsers, promise-based, supports CORS | HIGH |
| GitHub REST API | 2022-11-28 | Release data | `/repos/{owner}/{repo}/releases/latest` endpoint - CORS enabled for browser requests | HIGH |

### Deployment

| Technology | Version | Purpose | Why | Confidence |
|------------|---------|---------|-----|------------|
| GitHub Pages | Current | Hosting | Free, automatic HTTPS, zero config for static files | HIGH |

## Technology Decisions with Rationale

### 1. No JavaScript Framework

**Decision:** Use vanilla JavaScript, not React/Vue/Svelte/etc.

**Rationale:**
- **Scope mismatch**: Frameworks solve problems this project doesn't have (component reuse, state management across views, routing)
- **Bundle size**: A React app starts at ~40KB gzipped; vanilla JS for this project will be <5KB
- **Build complexity**: Frameworks require bundlers (Vite, Webpack), adding tooling overhead
- **Maintenance burden**: Framework versions change; vanilla JS written to modern standards is stable

**When frameworks WOULD make sense:** Multiple pages, shared components, complex state, team collaboration needing conventions.

### 2. No CSS Framework

**Decision:** Use custom CSS, not Tailwind/Bootstrap/etc.

**Rationale:**
- **Unique design**: A construction sign aesthetic requires custom styling anyway
- **File size**: Tailwind's purged output still larger than hand-written CSS for a single page
- **Build step**: Tailwind requires PostCSS processing
- **Modern CSS is powerful**: Native nesting, custom properties (variables), and `clamp()` cover most utility class use cases

**When CSS frameworks WOULD make sense:** Multiple pages with consistent UI patterns, rapid prototyping, team alignment on design system.

### 3. No Build Tools

**Decision:** Serve HTML/CSS/JS directly, no bundler/transpiler.

**Rationale:**
- **Browser support**: All target browsers (Chrome, Firefox, Safari, Edge - last 2 years) support ES2022+ natively
- **Simplicity**: Edit file, refresh browser - the ideal development loop
- **Deployment**: Push to GitHub, done - no CI/CD pipeline needed
- **Debugging**: Source code IS the running code - no source maps needed

**When build tools WOULD make sense:** TypeScript, JSX, SCSS, multiple JS files needing bundling, older browser support.

### 4. GitHub REST API (Unauthenticated)

**Decision:** Use the public releases endpoint without authentication.

**Rationale:**
- **Sufficient rate limit**: 60 requests/hour per IP is plenty for a display page (1 request per visitor)
- **No secrets to manage**: No API keys to leak, no token refresh logic
- **CORS enabled**: GitHub REST API returns `Access-Control-Allow-Origin: *` for public endpoints
- **Simpler code**: No auth headers, no OAuth flow

**Rate limit reality check:**
- 60 requests/hour = sufficient unless you have >60 unique visitors per hour
- Page refresh from same IP shares the rate limit
- Consider caching the response in localStorage with TTL to reduce redundant calls

**Endpoint:** `GET https://api.github.com/repos/anthropics/claude-code/releases/latest`

**Response includes:**
- `published_at`: ISO 8601 timestamp of the release
- `tag_name`: Version string
- `name`: Release title

### 5. Modern CSS Features to Use

| Feature | Use Case | Browser Support |
|---------|----------|-----------------|
| CSS Custom Properties | Theme colors, sign colors | 98%+ |
| CSS Nesting | Cleaner component styles | 91%+ (Dec 2024) |
| `clamp()` | Fluid typography | 95%+ |
| CSS Grid | Layout structure | 97%+ |
| `@layer` | Style organization (optional) | 92%+ |

**Note:** CSS `:has()` (parent selector) has 90%+ support but is not needed for this project.

## What NOT to Use

| Technology | Why Not |
|------------|---------|
| React/Vue/Svelte | Overkill - adds build step, bundle size, complexity for no benefit |
| Tailwind CSS | Requires build step, design is custom anyway |
| TypeScript | Single file, simple logic - types add overhead without value |
| Sass/Less | Modern CSS has nesting and variables natively |
| Axios | Fetch API is native and sufficient |
| jQuery | Obsolete for new projects |
| Any NPM packages | No node_modules = no dependency management |

## File Structure

```
project/
  index.html      # Single HTML file, entry point
  style.css       # All styles
  script.js       # All JavaScript (or inline in HTML)
  README.md       # Optional documentation
```

**Alternatively, even simpler:**
```
project/
  index.html      # Everything inline - CSS in <style>, JS in <script>
```

For a truly simple project, inlining CSS and JS reduces HTTP requests and keeps everything in one file. This is a valid choice, not an anti-pattern, for single-page projects.

## API Usage Pattern

```javascript
// Recommended pattern for GitHub releases fetch
async function fetchLatestRelease() {
  const REPO = 'anthropics/claude-code';
  const url = `https://api.github.com/repos/${REPO}/releases/latest`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 403) {
        // Rate limited
        throw new Error('Rate limited - try again later');
      }
      throw new Error(`HTTP ${response.status}`);
    }

    const release = await response.json();
    return {
      publishedAt: new Date(release.published_at),
      version: release.tag_name,
      name: release.name
    };
  } catch (error) {
    console.error('Failed to fetch release:', error);
    // Fallback: show error state to user
    throw error;
  }
}
```

## Caching Strategy (Optional Enhancement)

To reduce API calls and improve UX:

```javascript
const CACHE_KEY = 'claude-code-release';
const CACHE_TTL = 3600000; // 1 hour in ms

function getCachedRelease() {
  const cached = localStorage.getItem(CACHE_KEY);
  if (!cached) return null;

  const { data, timestamp } = JSON.parse(cached);
  if (Date.now() - timestamp > CACHE_TTL) {
    localStorage.removeItem(CACHE_KEY);
    return null;
  }
  return data;
}

function cacheRelease(data) {
  localStorage.setItem(CACHE_KEY, JSON.stringify({
    data,
    timestamp: Date.now()
  }));
}
```

## Installation

None required. This is the correct answer.

```bash
# Development
# Just open index.html in a browser, or use any static server:
npx serve .
python -m http.server 8000
php -S localhost:8000

# Deployment
git push  # If GitHub Pages is configured
```

## Deployment to GitHub Pages

1. Create repository on GitHub
2. Push code to `main` branch
3. Go to Settings > Pages
4. Set source to "Deploy from a branch" > `main` > `/ (root)`
5. Site available at `https://{username}.github.io/{repo}/`

No build step, no CI/CD configuration, no environment variables.

## Browser Support Target

| Browser | Minimum Version | Reason |
|---------|----------------|--------|
| Chrome | 100+ | Fetch, ES2022, CSS nesting |
| Firefox | 100+ | Fetch, ES2022, CSS nesting |
| Safari | 16+ | CSS nesting support |
| Edge | 100+ | Chromium-based |

This covers 95%+ of users. No polyfills needed.

## Sources

### HIGH Confidence (Official Documentation)
- [GitHub REST API - Releases Endpoint](https://docs.github.com/en/rest/releases/releases) - Verified endpoint, response format
- [GitHub REST API - CORS Support](https://docs.github.com/en/rest/using-the-rest-api/using-cors-and-jsonp-to-make-cross-origin-requests) - Verified CORS headers
- [GitHub REST API - Rate Limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) - Verified 60 req/hr unauthenticated
- [MDN - Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) - Canonical Fetch documentation

### MEDIUM Confidence (Verified Community Sources)
- [Frontend Masters - Modern CSS 2025](https://frontendmasters.com/blog/what-you-need-to-know-about-modern-css-2025-edition/) - CSS feature overview
- [DEV.to - CSS 2025](https://dev.to/karsten_biedermann/css-2025-more-power-for-modern-styling-beyond-sass-1o50) - Native CSS capabilities
- [DEV.to - Vanilla JS SPAs](https://dev.to/moseeh_52/building-modern-spas-with-vanilla-javascript-a-beginners-guide-9a3) - Vanilla JS patterns
- [GitHub Docs - Deploy Static Site](https://dev.to/mrdprasad/how-to-host-a-static-html-css-and-javascript-website-on-github-pages-a-step-by-step-guide-3o64) - GitHub Pages deployment

## Summary

The stack is deliberately minimal:

| Layer | Choice | Why |
|-------|--------|-----|
| Markup | HTML5 | It's the web |
| Styling | CSS3 (native) | Modern CSS needs no preprocessor |
| Logic | Vanilla JS | ES2022 is powerful, no framework needed |
| API | Fetch + GitHub REST | Native, CORS-enabled, simple |
| Hosting | GitHub Pages | Free, HTTPS, zero config |
| Build | None | Static files served directly |

**This is the correct stack for this project.** The temptation to add tools is strong, but resisting it results in a faster, simpler, more maintainable project.
