# How to Customize the Theme

Learn how to change the colors, fonts, and visual style of your Zgur(L) Index landing page.

## Prerequisites

- Zgur(L) Index set up on your computer
- A text editor
- Basic understanding of CSS (helpful but not required)

## Change the Color Scheme

### Step 1: Open the CSS File

Open `styles.css` in your text editor.

### Step 2: Locate the CSS Variables

Find the `:root` section at the top of the file (lines 1-15):

```css
:root {
  --primary-color: #1e3a8a;
  --secondary-color: #3b82f6;
  --accent-color: #60a5fa;
  --text-color: #e0e7ff;
  --background-dark: #0f172a;
  --card-background: rgba(30, 58, 138, 0.3);
  --border-color: #3b82f6;
  --hover-glow: rgba(59, 130, 246, 0.6);
}
```

### Step 3: Choose Your Colors

Replace the hex color codes with your preferred colors. Here are some popular color schemes:

**Purple Theme:**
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

**Green/Teal Theme:**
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

**Orange/Warm Theme:**
```css
:root {
  --primary-color: #9a3412;
  --secondary-color: #fb923c;
  --accent-color: #fdba74;
  --text-color: #ffedd5;
  --background-dark: #431407;
  --card-background: rgba(154, 52, 18, 0.3);
  --border-color: #fb923c;
  --hover-glow: rgba(251, 146, 60, 0.6);
}
```

### Step 4: Save and Test

1. Save `styles.css`
2. Refresh your browser (F5 or Cmd+R)
3. Your new color scheme should appear immediately

## Change the Header Text

### Step 1: Open index.html

Open `index.html` in your text editor.

### Step 2: Find the Header

Locate this line (around line 13):

```html
<h1>Zgur(L) Index</h1>
```

### Step 3: Replace the Text

Change it to whatever you want:

```html
<h1>My Quick Links</h1>
```

Or:

```html
<h1>John's Toolbox</h1>
```

### Step 4: Save and Refresh

Save the file and refresh your browser to see the change.

## Adjust Card Sizes

### Change Card Width

By default, cards are minimum 200px wide and automatically resize. To change this:

1. Open `styles.css`
2. Find this line (around line 89):

```css
grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
```

3. Change `200px` to your preferred minimum width:

```css
grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
```

Smaller values = more cards per row on large screens
Larger values = fewer, wider cards

### Change Card Height

To make cards taller or shorter:

1. Find the `.card` section (around line 97)
2. Add or modify the `min-height` property:

```css
.card {
  min-height: 180px; /* Change this value */
  /* ... other properties ... */
}
```

## Customize Fonts

### Use a Web Font

1. Open `index.html`
2. Add a Google Fonts link in the `<head>` section:

```html
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Zgur(L) Index</title>
  <!-- Add this line: -->
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
</head>
```

3. Open `styles.css`
4. Find the `body` section (around line 17)
5. Change the `font-family`:

```css
body {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  /* ... other properties ... */
}
```

### Popular Font Combinations

**Modern & Clean:**
```css
font-family: 'Inter', sans-serif;
```

**Elegant:**
```css
font-family: 'Playfair Display', serif;
```

**Monospace/Developer:**
```css
font-family: 'JetBrains Mono', monospace;
```

**Rounded/Friendly:**
```css
font-family: 'Nunito', sans-serif;
```

## Adjust Animation Speed

### Card Hover Animation

1. Open `styles.css`
2. Find the `.card` section (around line 97)
3. Modify the `transition` property:

```css
.card {
  transition: all 0.3s ease; /* 0.3s = 300 milliseconds */
}
```

Change `0.3s` to:
- `0.1s` - Very fast
- `0.5s` - Slower, more dramatic
- `0.8s` - Very slow

### Page Load Animation

To adjust the fade-in animation when cards appear:

1. Find the `@keyframes fadeInUp` section (around line 173)
2. Adjust the timing in `.card` (around line 135):

```css
animation: fadeInUp 0.6s ease-out forwards;
```

Change `0.6s` to your preferred speed.

## Change the Glow Effect Intensity

The neon glow effect can be adjusted:

1. Find the `.card::before` section (around line 108)
2. Modify the `box-shadow`:

```css
box-shadow: 0 0 20px var(--hover-glow);
```

Change `20px` to:
- `10px` - Subtle glow
- `30px` - Intense glow
- `40px` - Very bright glow

## Remove the Border Animation

If you prefer a simpler look without the animated border:

1. Find the `.card::before` section (around line 108)
2. Comment out or delete the entire `::before` block:

```css
/* .card::before {
  ...entire block...
} */
```

Or simply hide it:

```css
.card::before {
  display: none;
}
```

## Expected Results

After following these steps, you should have:

- A custom color scheme that matches your style
- Personalized header text
- Adjusted card sizes and spacing
- Custom fonts (if chosen)
- Animation speeds that feel right to you

## Troubleshooting

**Colors didn't change:**
- Make sure you saved `styles.css`
- Hard refresh the page (Ctrl+Shift+R or Cmd+Shift+R)
- Check the browser console (F12) for CSS errors

**Font didn't load:**
- Verify the Google Fonts link is in `index.html` `<head>` section
- Check your internet connection (web fonts load from Google's servers)
- Make sure the font name in CSS matches the Google Fonts link exactly

**Layout broke:**
- Double-check your CSS syntax (missing semicolons, braces)
- Revert to the original file if needed (use Git: `git checkout styles.css`)

## Next Steps

- **How to Add Custom Icons**: Learn to use custom SVG icons instead of emojis
- **How to Add Analytics**: Track visitors to your landing page
- **How to Add a Search Feature**: Filter cards in real-time

## Related Documentation

- [Reference: CSS Variables](/docs/reference/css-variables.md) - Complete list of customizable variables
- [Explanation: Design Philosophy](/docs/explanation/design-decisions.md) - Why the theme works the way it does