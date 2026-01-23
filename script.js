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
