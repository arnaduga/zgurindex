# CSS Variables Reference

Complete reference of all CSS custom properties (variables) available for theming and customization.

## Overview

Zgur(L) Index uses CSS custom properties defined in the `:root` selector, allowing easy theme customization without modifying the entire stylesheet.

## Location

All variables are defined in `styles.css` at the beginning of the file:

```css
:root {
  /* Variable definitions */
}
```

## Color Variables

### `--primary-color`

**Default:** `#1e3a8a` (Dark blue)

**Usage:** Primary background color for cards and UI elements.

**Applied to:**
- Card backgrounds (with transparency)
- Border gradients
- General theme base

**Example:**
```css
--primary-color: #1e3a8a;
```

**Color variations:**
- Lighter: `#2563eb`
- Darker: `#1e40af`

---

### `--secondary-color`

**Default:** `#3b82f6` (Medium blue)

**Usage:** Secondary accent color for borders and highlights.

**Applied to:**
- Border color for cards
- Focus states
- Hover effects

**Example:**
```css
--secondary-color: #3b82f6;
```

**Used in:**
- `.card` border
- `.search-input:focus` border

---

### `--accent-color`

**Default:** `#60a5fa` (Light blue)

**Usage:** Accent color for brighter highlights.

**Applied to:**
- Hover glow effects
- Active states
- Visual emphasis

**Example:**
```css
--accent-color: #60a5fa;
```

---

### `--text-color`

**Default:** `#e0e7ff` (Very light blue/white)

**Usage:** Primary text color throughout the interface.

**Applied to:**
- All text content
- Headings
- Descriptions
- Links

**Example:**
```css
--text-color: #e0e7ff;
```

**Contrast ratio:** Meets WCAG AA standards on dark backgrounds.

---

### `--background-dark`

**Default:** `#0f172a` (Very dark blue)

**Usage:** Main page background color.

**Applied to:**
- `body` background
- Overall page canvas

**Example:**
```css
--background-dark: #0f172a;
```

---

### `--card-background`

**Default:** `rgba(30, 58, 138, 0.3)` (Semi-transparent dark blue)

**Usage:** Background for card elements.

**Applied to:**
- `.card` background
- Search input background
- Modal backgrounds (if added)

**Note:** Uses alpha transparency (0.3 = 30% opacity).

**Example:**
```css
--card-background: rgba(30, 58, 138, 0.3);
```

---

### `--border-color`

**Default:** `#3b82f6` (Medium blue)

**Usage:** Default border color for UI elements.

**Applied to:**
- Card borders
- Input borders
- Container outlines

**Example:**
```css
--border-color: #3b82f6;
```

---

### `--hover-glow`

**Default:** `rgba(59, 130, 246, 0.6)` (Semi-transparent blue)

**Usage:** Glow effect color on card hover.

**Applied to:**
- `.card:hover::before` box-shadow
- Hover state visual effects

**Note:** Alpha value controls glow intensity.

**Example:**
```css
--hover-glow: rgba(59, 130, 246, 0.6);
```

---

## Spacing and Layout Variables

Currently, Zgur(L) Index does not define spacing variables. Spacing is hardcoded in individual CSS rules.

**Future enhancement:** Add spacing scale variables:
```css
--spacing-xs: 0.25rem;
--spacing-sm: 0.5rem;
--spacing-md: 1rem;
--spacing-lg: 2rem;
--spacing-xl: 3rem;
```

---

## Typography Variables

Currently, Zgur(L) Index does not define typography variables. Font properties are hardcoded.

**Future enhancement:** Add typography variables:
```css
--font-family-base: system-ui, -apple-system, sans-serif;
--font-size-base: 1rem;
--font-size-lg: 1.5rem;
--font-weight-normal: 400;
--font-weight-bold: 600;
```

---

## Animation Variables

Currently, animation timing is hardcoded. No variables exist for animation durations.

**Future enhancement:** Add animation variables:
```css
--transition-speed: 0.3s;
--animation-duration: 0.6s;
--ease-function: ease-out;
```

---

## Using CSS Variables

### In CSS

Reference variables using `var()`:

```css
.my-element {
  background-color: var(--primary-color);
  color: var(--text-color);
  border: 2px solid var(--border-color);
}
```

### With Fallbacks

Provide fallback values:

```css
.my-element {
  color: var(--text-color, #ffffff);
}
```

### In JavaScript

Access and modify variables:

```javascript
// Get a variable value
const root = document.documentElement;
const primaryColor = getComputedStyle(root)
  .getPropertyValue('--primary-color');

// Set a variable value
root.style.setProperty('--primary-color', '#4c1d95');
```

---

## Theming Examples

### Purple Theme

```css
:root {
  --primary-color: #4c1d95;
  --secondary-color: #a78bfa;
  --accent-color: #c4b5fd;
  --text-color: #ede9fe;
  --background-dark: #1e1b4b;
  --card-background: rgba(76, 29, 149, 0.3);
  --border-color: #a78bfa;
  --hover-glow: rgba(167, 139, 250, 0.6);
}
```

### Green/Teal Theme

```css
:root {
  --primary-color: #134e4a;
  --secondary-color: #2dd4bf;
  --accent-color: #5eead4;
  --text-color: #ccfbf1;
  --background-dark: #042f2e;
  --card-background: rgba(19, 78, 74, 0.3);
  --border-color: #2dd4bf;
  --hover-glow: rgba(45, 212, 191, 0.6);
}
```

### Dark Monochrome Theme

```css
:root {
  --primary-color: #1f2937;
  --secondary-color: #6b7280;
  --accent-color: #9ca3af;
  --text-color: #f3f4f6;
  --background-dark: #111827;
  --card-background: rgba(31, 41, 55, 0.5);
  --border-color: #6b7280;
  --hover-glow: rgba(107, 114, 128, 0.6);
}
```

### High Contrast Theme (Accessibility)

```css
:root {
  --primary-color: #000000;
  --secondary-color: #ffffff;
  --accent-color: #ffff00;
  --text-color: #ffffff;
  --background-dark: #000000;
  --card-background: rgba(0, 0, 0, 0.8);
  --border-color: #ffffff;
  --hover-glow: rgba(255, 255, 255, 0.9);
}
```

---

## Browser Support

CSS custom properties are supported in:

- ✅ Chrome 49+ (March 2016)
- ✅ Firefox 31+ (July 2014)
- ✅ Safari 9.1+ (March 2016)
- ✅ Edge 15+ (April 2017)
- ❌ Internet Explorer (not supported)

**Coverage:** 98%+ of users worldwide.

---

## Performance Considerations

### Repaints and Reflows

Changing CSS variables can trigger:

- **Repaints:** Color changes (cheap)
- **Reflows:** Layout changes (expensive)

All Zgur(L) Index variables trigger only repaints (colors, backgrounds, shadows).

### Inheritance

CSS variables inherit by default:

```css
:root {
  --text-color: #e0e7ff; /* Inherited by all descendants */
}
```

This is efficient and allows global theming.

### JavaScript Performance

Setting variables via JavaScript is fast:

```javascript
// Good: Single property update
root.style.setProperty('--primary-color', '#4c1d95');

// Bad: Multiple reflows
element.style.width = '200px';
element.style.height = '300px';
```

---

## Debugging

### Inspect Variables in DevTools

1. Open DevTools (F12)
2. Select an element
3. Go to "Computed" tab
4. Scroll to see variable values

### List All Variables

Run in console:

```javascript
const root = document.documentElement;
const styles = getComputedStyle(root);
const vars = Array.from(styles)
  .filter(prop => prop.startsWith('--'))
  .map(prop => `${prop}: ${styles.getPropertyValue(prop)}`);
console.log(vars.join('\n'));
```

### Override for Testing

Temporarily override in DevTools:

```css
:root {
  --primary-color: red !important;
}
```

---

## Accessibility Considerations

### Color Contrast

Ensure sufficient contrast between:
- `--text-color` and `--background-dark`
- `--text-color` and `--card-background`

**Tool:** [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)

**Target:** WCAG AA (4.5:1 for normal text, 3:1 for large text)

### Color Blindness

Test themes with color blindness simulators:
- [Coblis](https://www.color-blindness.com/coblis-color-blindness-simulator/)
- Chrome DevTools Vision Deficiency Emulation

Avoid relying solely on color for information.

---

## Related Documentation

- [How-to: Customize Theme](/docs/how-to/customize-theme.md) - Step-by-step theming guide
- [Explanation: Design System](/docs/explanation/design-decisions.md) - Why these colors were chosen
- [MDN: CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/--*) - Technical specification
