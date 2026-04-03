// State
let sites = [];

// DOM Elements
const cardsContainer = document.getElementById('cards-container');
const loadingElement = document.getElementById('loading');

/**
 * Initialize the application
 */
async function init() {
    showLoading();
    await loadSites();
    hideLoading();
    renderCards();
}

/**
 * Load sites from JSON file
 */
async function loadSites() {
    try {
        const response = await fetch('sites.json');
        if (!response.ok) {
            throw new Error('Failed to load sites');
        }
        sites = await response.json();
    } catch (error) {
        console.error('Error loading sites:', error);
        cardsContainer.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 2rem;">
                <p style="color: var(--neon-blue);">Error loading sites. Please check sites.json file.</p>
            </div>
        `;
    }
}

/**
 * Render all cards
 */
function renderCards() {
    cardsContainer.innerHTML = sites.map(site => createCard(site)).join('');
}

/**
 * Create HTML for a single card
 * @param {Object} site - Site object
 * @returns {string} HTML string
 */
function createCard(site) {
    const icon = site.icon || '🌐';
    const title = escapeHtml(site.title || 'Untitled');
    const description = escapeHtml(site.description || '');
    const url = escapeHtml(site.url || '#');

    return `
        <a href="${url}" target="_blank" rel="noopener noreferrer" class="card">
            <div class="card-icon">${icon}</div>
            <div class="card-title">${title}</div>
            <div class="card-description">${description}</div>
        </a>
    `;
}

/**
 * Show loading indicator
 */
function showLoading() {
    loadingElement.classList.add('active');
    cardsContainer.style.display = 'none';
}

/**
 * Hide loading indicator
 */
function hideLoading() {
    loadingElement.classList.remove('active');
    cardsContainer.style.display = 'grid';
}

/**
 * Escape HTML to prevent XSS
 * @param {string} text - Text to escape
 * @returns {string} Escaped text
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
