# JavaScript API Reference

Technical reference for the JavaScript functions and architecture in Zgur(L) Index.

## Overview

Zgur(L) Index uses vanilla JavaScript with no external dependencies. The application is structured around a simple data-loading and rendering pipeline.

## File Location

```
/app.js
```

## Architecture

```
Page Load
    ↓
init()
    ↓
loadSites()
    ↓
fetch sites.json
    ↓
renderCards(sites)
    ↓
createCard() for each site
    ↓
Display cards
```

---

## Functions

### `init()`

**Description:** Initializes the application on page load.

**Signature:**
```javascript
function init()
```

**Parameters:** None

**Returns:** `void`

**Behavior:**
1. Displays the loading spinner via `showLoading()`
2. Calls `loadSites()` to fetch and render site data

**Usage:**
```javascript
// Called automatically on DOMContentLoaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
```

**Error Handling:** None (errors propagate from `loadSites()`)

---

### `loadSites()`

**Description:** Fetches site data from `sites.json` and triggers rendering.

**Signature:**
```javascript
async function loadSites()
```

**Parameters:** None

**Returns:** `Promise<void>`

**Behavior:**
1. Fetches `sites.json` using the Fetch API
2. Parses JSON response
3. Passes data to `renderCards()`
4. On error: shows alert and hides loading spinner

**Example:**
```javascript
await loadSites();
```

**Error Handling:**
```javascript
try {
  const response = await fetch('sites.json');
  const sites = await response.json();
  renderCards(sites);
} catch (error) {
  console.error('Error loading sites:', error);
  alert('Failed to load sites. Please check sites.json');
  hideLoading();
}
```

**Exceptions:**
- Network errors (fetch fails)
- JSON parse errors (invalid JSON)
- File not found (404)

**Related:** `renderCards()`, `showLoading()`, `hideLoading()`

---

### `renderCards(sites)`

**Description:** Renders all site cards in the container.

**Signature:**
```javascript
function renderCards(sites)
```

**Parameters:**
- `sites` (`Array<Object>`): Array of site objects from `sites.json`

**Returns:** `void`

**Behavior:**
1. Gets the `#cardsContainer` element
2. Iterates over the `sites` array
3. Creates a card for each site using `createCard()`
4. Appends each card to the container
5. Hides the loading spinner

**Example:**
```javascript
const sites = [
  {
    title: 'GitHub',
    description: 'Developer platform',
    url: 'https://github.com',
    icon: '🐙'
  }
];
renderCards(sites);
```

**DOM Dependencies:**
- Requires element with `id="cardsContainer"`

**Side Effects:**
- Modifies the DOM by appending cards
- Hides the loading spinner

**Related:** `createCard()`, `hideLoading()`

---

### `createCard(site, index)`

**Description:** Creates a single card element for a site.

**Signature:**
```javascript
function createCard(site, index)
```

**Parameters:**
- `site` (`Object`): Site data object
  - `site.icon` (`string`): Emoji icon
  - `site.title` (`string`): Site title
  - `site.description` (`string`): Site description
  - `site.url` (`string`): Target URL
- `index` (`number`): Card index for animation delay

**Returns:** `HTMLDivElement` - The created card element

**Behavior:**
1. Creates a `<div>` element with class `card`
2. Sets animation delay based on `index`
3. Populates with escaped content
4. Adds click handler to open URL
5. Returns the element

**HTML Structure:**
```html
<div class="card" style="animation-delay: 0.1s">
  <span class="icon">🐙</span>
  <h2>GitHub</h2>
  <p>Developer platform</p>
</div>
```

**Example:**
```javascript
const site = {
  title: 'GitHub',
  description: 'Developer platform',
  url: 'https://github.com',
  icon: '🐙'
};
const card = createCard(site, 0);
document.body.appendChild(card);
```

**Security:**
- Escapes `title` and `description` via `escapeHtml()`
- Does NOT escape `icon` (assumes emoji)
- Does NOT escape `url` (direct assignment to `window.open()`)

**Animation:**
- Delay formula: `index * 0.1s`
- Example: Card 0 = 0s, Card 1 = 0.1s, Card 2 = 0.2s

**Event Handling:**
- Click: Opens URL in new tab with `window.open()`
- Includes `noopener,noreferrer` for security

**Related:** `escapeHtml()`

---

### `escapeHtml(text)`

**Description:** Escapes HTML special characters to prevent XSS attacks.

**Signature:**
```javascript
function escapeHtml(text)
```

**Parameters:**
- `text` (`string`): Input text to escape

**Returns:** `string` - HTML-safe escaped text

**Behavior:**
Creates a temporary text node and retrieves its `textContent`, which automatically escapes HTML entities.

**Character Escaping:**
- `<` → `&lt;`
- `>` → `&gt;`
- `&` → `&amp;`
- `"` → `&quot;`
- `'` → `&#039;`

**Example:**
```javascript
escapeHtml('<script>alert("XSS")</script>');
// Returns: '&lt;script&gt;alert("XSS")&lt;/script&gt;'

escapeHtml('GitHub & GitLab');
// Returns: 'GitHub &amp; GitLab'
```

**Implementation:**
```javascript
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
```

**Security:**
- Prevents XSS via `title` and `description` fields
- Does NOT prevent XSS via `url` (use with caution)

**Performance:** O(1), very fast

**Related:** `createCard()`

---

### `showLoading()`

**Description:** Displays the loading spinner.

**Signature:**
```javascript
function showLoading()
```

**Parameters:** None

**Returns:** `void`

**Behavior:**
Removes the `hidden` class from the `#loading` element.

**Example:**
```javascript
showLoading();
```

**DOM Dependencies:**
- Requires element with `id="loading"`

**CSS Dependency:**
```css
.hidden {
  display: none;
}
```

**Related:** `hideLoading()`, `init()`

---

### `hideLoading()`

**Description:** Hides the loading spinner.

**Signature:**
```javascript
function hideLoading()
```

**Parameters:** None

**Returns:** `void`

**Behavior:**
Adds the `hidden` class to the `#loading` element.

**Example:**
```javascript
hideLoading();
```

**DOM Dependencies:**
- Requires element with `id="loading"`

**Related:** `showLoading()`, `renderCards()`

---

## Data Structures

### Site Object

**Structure:**
```typescript
interface Site {
  title: string;       // Display name
  description: string; // Brief description
  url: string;         // Target URL
  icon: string;        // Emoji character
}
```

**Example:**
```javascript
{
  title: "GitHub",
  description: "Where developers build software",
  url: "https://github.com",
  icon: "🐙"
}
```

**Validation:** None at runtime (assumes valid structure)

**See also:** [sites.json Schema Reference](/docs/reference/sites-json-schema.md)

---

## DOM Elements

### Required Elements

**`#cardsContainer`**
- **Type:** `<div>`
- **Purpose:** Container for all card elements
- **Location:** `index.html` line ~16

**`#loading`**
- **Type:** `<div>`
- **Purpose:** Loading spinner
- **Location:** `index.html` line ~18

---

## Events

### Page Load

**Event:** `DOMContentLoaded`

**Handler:** `init()`

**Implementation:**
```javascript
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
```

**Purpose:** Ensures DOM is ready before initialization

---

### Card Click

**Event:** `click`

**Target:** `.card` elements

**Handler:** Anonymous function in `createCard()`

**Behavior:**
```javascript
card.addEventListener('click', () => {
  window.open(site.url, '_blank', 'noopener,noreferrer');
});
```

**Security:** `noopener,noreferrer` prevents reverse tabnabbing

---

## Error Handling

### Network Errors

**Scenario:** `sites.json` fails to load

**Handling:**
```javascript
catch (error) {
  console.error('Error loading sites:', error);
  alert('Failed to load sites. Please check sites.json');
  hideLoading();
}
```

**User Feedback:** Alert dialog + console error

---

### JSON Parse Errors

**Scenario:** Invalid JSON in `sites.json`

**Handling:** Same as network errors (caught by `catch` block)

**Example Error:**
```
SyntaxError: Unexpected token } in JSON at position 42
```

---

### Missing Properties

**Scenario:** Site object missing `title`, `description`, `url`, or `icon`

**Handling:** None (will cause runtime errors or empty cards)

**Recommendation:** Validate JSON structure manually

---

## Performance

### Time Complexity

- `init()`: O(1)
- `loadSites()`: O(n) where n = network latency
- `renderCards()`: O(m) where m = number of sites
- `createCard()`: O(1)
- `escapeHtml()`: O(k) where k = string length

**Overall:** O(m) dominated by card rendering

### Space Complexity

- O(m) where m = number of sites
- Each card creates 4 DOM elements (div, span, h2, p)

### Optimization Opportunities

1. **Lazy loading:** Render visible cards first
2. **Virtual scrolling:** For > 100 cards
3. **Memoization:** Cache escaped strings
4. **Batch DOM updates:** Use DocumentFragment

---

## Security

### XSS Prevention

**Protected:**
- ✅ `title` (escaped)
- ✅ `description` (escaped)

**NOT Protected:**
- ❌ `url` (direct window.open)
- ❌ `icon` (assumed safe emoji)

**Recommendation:**
- Validate URLs server-side
- Avoid `javascript:` URLs in `sites.json`

### Reverse Tabnabbing

**Prevention:**
```javascript
window.open(url, '_blank', 'noopener,noreferrer');
```

Prevents opened tabs from accessing `window.opener`.

---

## Browser Compatibility

### JavaScript Features Used

- ✅ `async`/`await` (ES2017)
- ✅ `fetch()` API (Widely supported)
- ✅ `classList` API (Modern browsers)
- ✅ Template literals (ES2015)

### Minimum Browser Versions

- Chrome 55+ (Dec 2016)
- Firefox 52+ (Mar 2017)
- Safari 10.1+ (Mar 2017)
- Edge 15+ (Apr 2017)

**Coverage:** 98%+ of users

---

## Extending the API

### Adding Custom Functionality

**Example: Add a "favorite" system**

```javascript
// Store favorites in localStorage
function toggleFavorite(siteUrl) {
  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
  const index = favorites.indexOf(siteUrl);

  if (index > -1) {
    favorites.splice(index, 1); // Remove
  } else {
    favorites.push(siteUrl); // Add
  }

  localStorage.setItem('favorites', JSON.stringify(favorites));
}

// Modify createCard() to add favorite button
function createCard(site, index) {
  // ... existing code ...

  const favoriteBtn = document.createElement('button');
  favoriteBtn.textContent = '⭐';
  favoriteBtn.onclick = (e) => {
    e.stopPropagation(); // Prevent card click
    toggleFavorite(site.url);
  };
  card.appendChild(favoriteBtn);

  return card;
}
```

### Adding Plugins

Create a plugin system:

```javascript
const plugins = [];

function registerPlugin(plugin) {
  plugins.push(plugin);
}

function runPlugins(hook, data) {
  plugins.forEach(plugin => {
    if (plugin[hook]) {
      plugin[hook](data);
    }
  });
}

// In renderCards():
runPlugins('beforeRender', sites);
// ... render cards ...
runPlugins('afterRender', sites);
```

---

## Testing

### Manual Testing

```javascript
// Test in browser console

// 1. Test escapeHtml
escapeHtml('<script>alert("XSS")</script>');

// 2. Test createCard
const testSite = {
  title: 'Test',
  description: 'Testing',
  url: 'https://example.com',
  icon: '🧪'
};
const card = createCard(testSite, 0);
document.body.appendChild(card);

// 3. Test loadSites
loadSites();
```

### Automated Testing (Future)

Example with Jest:

```javascript
test('escapeHtml prevents XSS', () => {
  const malicious = '<script>alert("XSS")</script>';
  const safe = escapeHtml(malicious);
  expect(safe).toBe('&lt;script&gt;alert("XSS")&lt;/script&gt;');
});
```

---

## Related Documentation

- [sites.json Schema Reference](/docs/reference/sites-json-schema.md)
- [How-to: Add Search Functionality](/docs/how-to/add-search-functionality.md)
- [Explanation: Architecture](/docs/explanation/architecture.md)
