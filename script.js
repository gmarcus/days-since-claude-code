// Constants
const CACHE_KEY = 'claude-code-release';
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes in milliseconds
const API_URL = 'https://api.github.com/repos/anthropics/claude-code/releases/latest';

// Snark messaging system - escalating tones based on days since release
const SNARK_TIERS = {
    0: {
        name: 'calm',
        messages: [
            'Fresh off the build server. Pristine.',
            'Release notes still warm. Enjoy it.',
            'The deploy pipeline is satisfied.',
            'All systems nominal. For now.',
            'CI/CD gods are pleased today.',
            'Ship it energy achieved.',
            'The sprint ended on time. Remarkable.'
        ]
    },
    1: {
        name: 'content',
        messages: [
            'Still within acceptable parameters.',
            'The backlog can wait another day.',
            'Tech debt? What tech debt?',
            'Standup was brief. Life is good.',
            'No hotfixes required. Yet.',
            'Works on my machine. Works everywhere.',
            'The Jira board is suspiciously calm.',
            'Tests are passing. Suspiciously.'
        ]
    },
    2: {
        name: 'concerned',
        messages: [
            'Starting to eye the release calendar...',
            'The PM asked about the roadmap.',
            'Someone mentioned "quick fix" in Slack.',
            'Git blame is getting more frequent.',
            'Sprint velocity discussions incoming.',
            'The product owner is "just checking in".',
            'Dependency updates are piling up.',
            'Code review queue growing longer.'
        ]
    },
    3: {
        name: 'worried',
        messages: [
            'This is fine. Everything is fine.',
            'The build server makes concerning noises.',
            'Feature flags are multiplying.',
            'Someone scheduled a "sync" meeting.',
            'The intern asked about deployment.',
            'Merge conflicts breeding in the shadows.',
            'QA has "a few questions".',
            'The on-call rotation gets nervous.',
            'Docker containers getting restless.'
        ]
    },
    4: {
        name: 'panic',
        messages: [
            'SHIP SOMETHING. ANYTHING.',
            'THE SPRINT BOARD IS ON FIRE.',
            'RED ALERT. DEPLOY STATIONS.',
            'Management wants a "status update".',
            'The tech debt has become sentient.',
            'FRIDAY DEPLOY LOOKING REAL TEMPTING.',
            'Stack Overflow visits: CRITICAL.',
            'The CI pipeline is crying.',
            'EMERGENCY STANDUP CONVENED.'
        ]
    },
    5: {
        name: 'meltdown',
        messages: [
            '{days} DAYS. {days}! THE COMMIT HISTORY WEEPS.',
            'DAY {days}: THE BACKLOG HAS CONSUMED ALL HOPE.',
            '{days} DAYS WITHOUT RELEASE. SEND COFFEE. SEND HELP.',
            'THE DEPLOYMENT SCRIPTS HAVE FILED FOR ABANDONMENT. {days} DAYS.',
            'DAY {days}: WE HAVE FORGOTTEN WHAT GREEN BUILDS LOOK LIKE.',
            '{days} DAYS. THE INTERNS HAVE STAGED A REBELLION.',
            'ALERT: {days} DAYS. GIT PUSH IS NOW A DISTANT MEMORY.',
            'DAY {days}. THE STAND-UP HAS BECOME A SIT-DOWN. A LIE-DOWN.',
            '{days} DAYS. EVEN THE RUBBER DUCK HAS GIVEN UP.'
        ]
    }
};

// Snark tier selection based on day count
function getTierForDays(days) {
    if (days <= 1) return 0;
    if (days <= 4) return 1;
    if (days <= 7) return 2;
    if (days <= 13) return 3;
    if (days <= 29) return 4;
    return 5;
}

// Get snark message with rotation for variety
function getSnarkMessage(days) {
    const tierLevel = getTierForDays(days);
    const tier = SNARK_TIERS[tierLevel];
    const messages = tier.messages;

    let messageIndex;
    try {
        // Get stored rotation index
        const storedIndex = parseInt(localStorage.getItem('snark-index') || '0', 10);
        messageIndex = storedIndex % messages.length;
        // Increment for next visit (mod 1000 to prevent overflow)
        localStorage.setItem('snark-index', String((storedIndex + 1) % 1000));
    } catch (e) {
        // Private browsing fallback - random selection
        messageIndex = Math.floor(Math.random() * messages.length);
    }

    let message = messages[messageIndex];

    // Replace {days} placeholder for high tiers
    if (tierLevel >= 4) {
        message = message.replace(/\{days\}/g, String(days));
    }

    return {
        message: message,
        tierLevel: tierLevel,
        tierName: tier.name
    };
}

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
    errorMessage: document.getElementById('error-message'),
    snarkMessage: document.getElementById('snark-message')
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
    // 0-7: green (calm), 8-14: amber (concerned), 15+: red (alarming)
    // Uses darkened urgency colors that pass WCAG AA on cream background
    if (days <= 7) {
        elements.dayCount.style.color = 'var(--color-urgency-green)';
    } else if (days <= 14) {
        elements.dayCount.style.color = 'var(--color-urgency-amber)';
    } else {
        elements.dayCount.style.color = 'var(--color-urgency-red)';
    }

    // Display snark message
    displaySnark(days);
}

// Display snark message with tier-appropriate styling
function displaySnark(days) {
    const { message, tierLevel } = getSnarkMessage(days);

    // Set message text with curly double quotation marks
    elements.snarkMessage.textContent = '\u201C' + message + '\u201D';

    // Remove all tier classes, add current tier
    elements.snarkMessage.className = 'snark-message';
    elements.snarkMessage.classList.add(`snark-tier-${tierLevel}`);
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
