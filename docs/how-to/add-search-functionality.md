# How to Add Search Functionality

Add a search bar that allows users to filter the link cards in real-time as they type.

## Goal

Add a search input that filters the displayed cards based on the title or description, making it easier to find specific tools when you have many links.

## Prerequisites

- Zgur(L) Index set up on your computer
- Basic understanding of HTML and JavaScript (helpful but not required)

## Step 1: Add the Search Input HTML

Open `index.html` and add a search bar below the header.

### Find the Header Section

Locate this code (around line 13-15):

```html
<header>
  <h1>Zgur(L) Index</h1>
</header>
```

### Add the Search Input

Replace it with:

```html
<header>
  <h1>Zgur(L) Index</h1>
  <div class="search-container">
    <input
      type="text"
      id="searchInput"
      class="search-input"
      placeholder="Search tools..."
      autocomplete="off"
    >
  </div>
</header>
```

Save the file.

## Step 2: Style the Search Input

Open `styles.css` and add styling for the search bar.

### Add CSS After Header Styles

Find the `header` section (around line 37-42) and add this code after it:

```css
/* Search Bar Styles */
.search-container {
  margin-top: 1.5rem;
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
}

.search-input {
  width: 100%;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  border: 2px solid var(--border-color);
  border-radius: 8px;
  background: var(--card-background);
  color: var(--text-color);
  transition: all 0.3s ease;
  outline: none;
}

.search-input::placeholder {
  color: rgba(224, 231, 255, 0.5);
}

.search-input:focus {
  border-color: var(--accent-color);
  box-shadow: 0 0 15px rgba(59, 130, 246, 0.3);
  background: rgba(30, 58, 138, 0.5);
}

/* Hide cards that don't match search */
.card.hidden {
  display: none;
}
```

Save the file and refresh your browser. You should now see a search bar below the header!

## Step 3: Add Search Functionality

Now let's make the search bar actually filter the cards.

### Open app.js

Open `app.js` in your text editor.

### Add Search Function

Add this code at the end of the file (after the `init()` function call):

```javascript
/**
 * Filter cards based on search input
 * @param {string} searchTerm - The search query
 */
function filterCards(searchTerm) {
  const cards = document.querySelectorAll('.card');
  const lowerSearchTerm = searchTerm.toLowerCase().trim();

  cards.forEach(card => {
    const title = card.querySelector('h2').textContent.toLowerCase();
    const description = card.querySelector('p').textContent.toLowerCase();

    // Check if title or description matches the search term
    const matches = title.includes(lowerSearchTerm) ||
                   description.includes(lowerSearchTerm);

    // Show or hide card based on match
    if (matches || lowerSearchTerm === '') {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
}

/**
 * Set up search input event listener
 */
function setupSearch() {
  const searchInput = document.getElementById('searchInput');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      filterCards(e.target.value);
    });
  }
}

// Initialize search after DOM is loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupSearch);
} else {
  setupSearch();
}
```

### Update the init() Function

Find the `renderCards()` function (around line 51) and add the search setup after rendering:

Modify the end of `renderCards()` function:

```javascript
function renderCards(sites) {
  const container = document.getElementById('cardsContainer');

  sites.forEach((site, index) => {
    const card = createCard(site, index);
    container.appendChild(card);
  });

  hideLoading();

  // Set up search after cards are rendered
  setupSearch();
}
```

Save the file.

## Step 4: Test the Search

1. Refresh your browser (F5 or Cmd+R)
2. You should see a search bar below the header
3. Start typing in the search bar
4. Cards should appear/disappear based on your search

Try searching for:
- Part of a title (e.g., "Git" to find "GitHub")
- Part of a description
- Clearing the search to show all cards again

## Step 5: Add "No Results" Message (Optional)

Let's add a message when no cards match the search.

### Add HTML for No Results Message

Open `index.html` and add this inside the `<main>` tag, before the cards container:

```html
<main>
  <div id="noResults" class="no-results hidden">
    <p>No tools found matching your search.</p>
  </div>
  <div id="cardsContainer" class="cards-container"></div>
  <div id="loading" class="loading">
    <!-- ... existing loading spinner ... -->
  </div>
</main>
```

### Add CSS for No Results

Add this to `styles.css`:

```css
/* No Results Message */
.no-results {
  text-align: center;
  padding: 3rem 1rem;
  color: rgba(224, 231, 255, 0.6);
  font-size: 1.1rem;
}

.no-results.hidden {
  display: none;
}
```

### Update the Filter Function

Modify the `filterCards()` function in `app.js`:

```javascript
function filterCards(searchTerm) {
  const cards = document.querySelectorAll('.card');
  const lowerSearchTerm = searchTerm.toLowerCase().trim();
  let visibleCount = 0;

  cards.forEach(card => {
    const title = card.querySelector('h2').textContent.toLowerCase();
    const description = card.querySelector('p').textContent.toLowerCase();

    const matches = title.includes(lowerSearchTerm) ||
                   description.includes(lowerSearchTerm);

    if (matches || lowerSearchTerm === '') {
      card.classList.remove('hidden');
      visibleCount++;
    } else {
      card.classList.add('hidden');
    }
  });

  // Show/hide "no results" message
  const noResults = document.getElementById('noResults');
  if (noResults) {
    if (visibleCount === 0 && lowerSearchTerm !== '') {
      noResults.classList.remove('hidden');
    } else {
      noResults.classList.add('hidden');
    }
  }
}
```

## Expected Results

After completing these steps, you should have:

- ✅ A search bar below the header
- ✅ Real-time filtering as you type
- ✅ Smooth show/hide animations for cards
- ✅ Case-insensitive search
- ✅ Search works on both titles and descriptions
- ✅ "No results" message when nothing matches (optional)

## Enhancements (Optional)

### Add a Clear Button

Add an X button to clear the search:

```html
<div class="search-container">
  <input
    type="text"
    id="searchInput"
    class="search-input"
    placeholder="Search tools..."
    autocomplete="off"
  >
  <button id="clearSearch" class="clear-btn hidden">×</button>
</div>
```

Add JavaScript to handle the clear button:

```javascript
function setupSearch() {
  const searchInput = document.getElementById('searchInput');
  const clearBtn = document.getElementById('clearSearch');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      filterCards(e.target.value);

      // Show/hide clear button
      if (clearBtn) {
        if (e.target.value) {
          clearBtn.classList.remove('hidden');
        } else {
          clearBtn.classList.add('hidden');
        }
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      filterCards('');
      clearBtn.classList.add('hidden');
      searchInput.focus();
    });
  }
}
```

### Add Keyboard Shortcut

Add a keyboard shortcut (Ctrl+K or Cmd+K) to focus the search:

```javascript
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    document.getElementById('searchInput')?.focus();
  }
});
```

## Troubleshooting

**Search not working:**
- Check the browser console (F12) for JavaScript errors
- Verify `setupSearch()` is called after cards are rendered
- Make sure the search input has `id="searchInput"`

**Cards not hiding:**
- Verify the `.card.hidden` CSS class exists in `styles.css`
- Check that card elements have the `card` class

**Search is case-sensitive:**
- Make sure you're using `.toLowerCase()` on both search term and card content

## Next Steps

- **How to Add Keyboard Navigation**: Navigate cards with arrow keys
- **How to Add Categories**: Group and filter cards by category
- **How to Highlight Search Terms**: Show matched text in yellow

## Related Documentation

- [Reference: JavaScript API](/docs/reference/javascript-api.md)
- [Explanation: Search Implementation](/docs/explanation/search-architecture.md)