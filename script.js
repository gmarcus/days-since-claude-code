// Constants
const CACHE_KEY = 'claude-code-release';
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes in milliseconds
const API_URL = 'https://api.github.com/repos/anthropics/claude-code/releases/latest';

// localStorage TTL Wrapper
function setWithExpiry(key, value, ttlMs) {
    const item = {
        value: value,
        expiry: Date.now() + ttlMs
    };
    try {
        localStorage.setItem(key, JSON.stringify(item));
    } catch (e) {
        // Silently fail for private browsing mode
        console.warn('localStorage unavailable:', e.message);
    }
}

function getWithExpiry(key) {
    try {
        const itemStr = localStorage.getItem(key);
        if (!itemStr) return null;

        const item = JSON.parse(itemStr);
        if (Date.now() > item.expiry) {
            localStorage.removeItem(key);
            return null;
        }
        return item.value;
    } catch (e) {
        // Silently fail for private browsing mode
        console.warn('localStorage unavailable:', e.message);
        return null;
    }
}

// UTC Day Calculation
function daysSince(isoDateString) {
    const releaseDate = new Date(isoDateString);
    const now = new Date();

    // Convert to UTC midnight to avoid DST/timezone issues
    const releaseUtc = Date.UTC(
        releaseDate.getUTCFullYear(),
        releaseDate.getUTCMonth(),
        releaseDate.getUTCDate()
    );
    const nowUtc = Date.UTC(
        now.getUTCFullYear(),
        now.getUTCMonth(),
        now.getUTCDate()
    );

    const MS_PER_DAY = 24 * 60 * 60 * 1000;
    return Math.floor((nowUtc - releaseUtc) / MS_PER_DAY);
}

// GitHub API Fetch with error handling
async function fetchLatestRelease() {
    // Check cache first
    const cached = getWithExpiry(CACHE_KEY);
    if (cached) {
        return cached;
    }

    // Fetch from API
    let response;
    try {
        response = await fetch(API_URL);
    } catch (error) {
        // Network error (offline, DNS failure)
        throw new Error('Network error: Unable to reach GitHub');
    }

    if (!response.ok) {
        if (response.status === 403 || response.status === 429) {
            throw new Error('Rate limited: Too many requests to GitHub');
        }
        if (response.status === 404) {
            throw new Error('Repository not found');
        }
        throw new Error(`GitHub API error: ${response.status}`);
    }

    let data;
    try {
        data = await response.json();
    } catch (error) {
        throw new Error('Invalid response from GitHub');
    }

    // Extract only what we need
    const releaseData = {
        published_at: data.published_at,
        tag_name: data.tag_name
    };

    // Cache the result
    setWithExpiry(CACHE_KEY, releaseData, CACHE_TTL);

    return releaseData;
}

// DOM element references
const elements = {
    loading: document.getElementById('loading'),
    content: document.getElementById('content'),
    error: document.getElementById('error'),
    dayCount: document.getElementById('day-count'),
    errorMessage: document.getElementById('error-message')
};

// State transition functions
function showLoading() {
    elements.loading.classList.remove('hidden');
    elements.content.classList.add('hidden');
    elements.error.classList.add('hidden');
}

function showContent(days) {
    elements.loading.classList.add('hidden');
    elements.content.classList.remove('hidden');
    elements.error.classList.add('hidden');

    elements.dayCount.textContent = days;

    // Update color based on day count (urgency)
    // 0-7: green (calm), 8-14: yellow (concerned), 15+: red (alarming)
    if (days <= 7) {
        elements.dayCount.style.color = 'var(--color-green)';
    } else if (days <= 14) {
        elements.dayCount.style.color = 'var(--color-yellow)';
    } else {
        elements.dayCount.style.color = 'var(--color-red)';
    }
}

function showError(message) {
    elements.loading.classList.add('hidden');
    elements.content.classList.add('hidden');
    elements.error.classList.remove('hidden');

    // Construction-themed error messages
    const themedMessage = message.includes('Rate limited')
        ? 'WORK ZONE OVERLOADED - Try again in a minute'
        : message.includes('Network')
        ? 'ROAD CLOSED - Check your connection'
        : 'UNDER ACTUAL CONSTRUCTION - ' + message;

    elements.errorMessage.textContent = themedMessage;
}

// Main initialization
async function init() {
    showLoading();

    try {
        const release = await fetchLatestRelease();
        const days = daysSince(release.published_at);
        showContent(days);
    } catch (error) {
        showError(error.message);
    }
}

// Run on page load
init();
