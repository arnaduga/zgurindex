# sites.json Schema Reference

Complete technical reference for the `sites.json` configuration file.

## Overview

The `sites.json` file defines the links that appear as cards on your Zgur(L) Index landing page. It must contain a valid JSON array of site objects.

## File Location

```
/sites.json
```

Located in the project root directory.

## Schema Definition

### Root Structure

```json
[
  {
    "title": string,
    "description": string,
    "url": string,
    "icon": string
  }
]
```

**Type:** Array of objects

**Minimum items:** 0 (empty array is valid but will show no cards)

**Maximum items:** No enforced limit (recommended: 50 for performance)

## Site Object Properties

### `title`

**Type:** `string`

**Required:** Yes

**Description:** The display name of the link/tool.

**Constraints:**
- Must not be empty
- Recommended length: 1-30 characters
- Displayed as the card heading

**Examples:**
```json
"title": "GitHub"
"title": "IT Tools"
"title": "Uptime Kuma"
```

**Rendering:**
- Displayed in an `<h2>` element
- Escaped for XSS prevention
- Font size: 1.5rem (24px)
- Color: `var(--text-color)`

---

### `description`

**Type:** `string`

**Required:** Yes

**Description:** A brief description of what the link/tool does.

**Constraints:**
- Must not be empty
- Recommended length: 10-80 characters
- Should be concise and descriptive

**Examples:**
```json
"description": "Where developers build software"
"description": "A handy toolbox for developers"
"description": "Self-hosted monitoring tool"
```

**Rendering:**
- Displayed in a `<p>` element
- Escaped for XSS prevention
- Font size: 0.9rem (14.4px)
- Color: `rgba(224, 231, 255, 0.8)` (slightly transparent)

---

### `url`

**Type:** `string` (valid URL)

**Required:** Yes

**Description:** The target URL that opens when the card is clicked.

**Constraints:**
- Must be a valid URL
- Should start with `http://` or `https://`
- Can be absolute or protocol-relative

**Examples:**
```json
"url": "https://github.com"
"url": "https://tools.example.com"
"url": "http://192.168.1.100:3000"
```

**Behavior:**
- Opens in a new tab (`target="_blank"`)
- Includes `rel="noopener noreferrer"` for security
- No URL validation at runtime (invalid URLs will fail to open)

**Security:**
- URLs are not escaped in JavaScript
- Avoid `javascript:` URLs (XSS risk)
- The application does not filter URLs

---

### `icon`

**Type:** `string` (emoji character)

**Required:** Yes

**Description:** An emoji displayed on the card.

**Constraints:**
- Should be a single emoji character
- Multi-character emojis (👨‍💻) are supported
- Plain text is valid but emojis are recommended

**Examples:**
```json
"icon": "🔧"
"icon": "🚀"
"icon": "📊"
"icon": "🐙"
```

**Rendering:**
- Displayed in a `<span>` element with class `icon`
- Font size: 3rem (48px)
- No emoji font fallback (uses system emoji)

**Recommendations:**
- Use emojis from Emojipedia for cross-platform compatibility
- Avoid complex emojis that may not render on all systems
- Test on multiple devices/browsers

---

## Complete Example

```json
[
  {
    "title": "GitHub",
    "description": "Where developers build software",
    "url": "https://github.com",
    "icon": "🐙"
  },
  {
    "title": "IT Tools",
    "description": "A handy toolbox for developers",
    "url": "https://it-tools.tech",
    "icon": "🔧"
  },
  {
    "title": "Uptime Kuma",
    "description": "Self-hosted monitoring tool",
    "url": "https://uptime.kuma.pet",
    "icon": "📊"
  }
]
```

## Validation Rules

### JSON Syntax

- Must be valid JSON (use a validator to check)
- All strings must use double quotes (`"`)
- No trailing commas allowed
- UTF-8 encoding required for emoji support

### Common Errors

**Trailing comma:**
```json
[
  { "title": "A", "description": "B", "url": "C", "icon": "D" },
  { "title": "E", "description": "F", "url": "G", "icon": "H" }, // ❌ Trailing comma
]
```

**Missing comma:**
```json
[
  { "title": "A", "description": "B", "url": "C", "icon": "D" } // ❌ Missing comma
  { "title": "E", "description": "F", "url": "G", "icon": "H" }
]
```

**Single quotes:**
```json
{ 'title': 'GitHub' } // ❌ Must use double quotes
```

**Correct:**
```json
[
  { "title": "A", "description": "B", "url": "C", "icon": "D" },
  { "title": "E", "description": "F", "url": "G", "icon": "H" }
]
```

## Error Handling

### Loading Errors

If `sites.json` fails to load or parse:

1. An error is logged to the browser console
2. An alert is shown to the user: "Failed to load sites. Please check sites.json"
3. The loading spinner is hidden
4. No cards are displayed

### Missing Properties

If a site object is missing required properties:

- The card will still be created
- Missing properties will render as empty or cause JavaScript errors
- No runtime validation is performed

**Recommendation:** Always include all four properties.

## Performance Considerations

### File Size

- Small file: < 10 KB (recommended)
- Medium file: 10-50 KB
- Large file: > 50 KB (may impact load time)

### Number of Cards

- Optimal: 6-12 cards
- Good: 12-30 cards
- Many: 30-50 cards
- Too many: > 50 cards (consider pagination or categories)

### Caching

- The file is fetched on every page load
- Browser caching applies based on server headers
- For GitHub Pages: cached with default settings

## Security Considerations

### XSS Prevention

The application implements XSS prevention:

- `title` and `description` are escaped via `escapeHtml()` function
- HTML entities are converted before rendering
- User input cannot inject scripts via these fields

### URL Security

- URLs are NOT validated or sanitized
- Avoid `javascript:` URLs
- All links include `rel="noopener noreferrer"`

### Sensitive Data

- Do not include sensitive information (passwords, API keys, tokens)
- The file is publicly accessible when deployed

## Migration and Versioning

### Current Version

Schema version: 1.0 (no version field in JSON)

### Future Compatibility

Potential future fields (not currently supported):

```json
{
  "title": "GitHub",
  "description": "Where developers build software",
  "url": "https://github.com",
  "icon": "🐙",
  "category": "Development",        // Future
  "tags": ["code", "git"],          // Future
  "featured": true,                 // Future
  "customColor": "#f05033"          // Future
}
```

Unknown fields are currently ignored (forward compatible).

## Tools and Utilities

### Validation

Validate your JSON:
- [JSONLint](https://jsonlint.com/)
- Built-in editor validation (VS Code, Sublime)

### Generation

Generate from spreadsheet:
```javascript
// Example: Convert CSV to JSON
const csv = `title,description,url,icon
GitHub,Developer platform,https://github.com,🐙
IT Tools,Developer toolbox,https://it-tools.tech,🔧`;

const lines = csv.split('\n').slice(1);
const sites = lines.map(line => {
  const [title, description, url, icon] = line.split(',');
  return { title, description, url, icon };
});

console.log(JSON.stringify(sites, null, 2));
```

## Related Documentation

- [Tutorial: Getting Started](/docs/tutorials/getting-started.md) - Learn to add your first links
- [How-to: Customize Theme](/docs/how-to/customize-theme.md) - Style your cards
- [JavaScript API Reference](/docs/reference/javascript-api.md) - How the data is processed
