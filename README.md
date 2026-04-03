# Zgur(L) index

A lightweight, static site index page with a dark blue theme and neon borders. Perfect for GitHub Pages.

## Features

- 🎨 Dark blue theme with cyan neon border effects
- ⚡ Lightweight and fast loading
- 📱 Fully responsive design
- ✨ Smooth hover effects with zoom animation
- 🎯 Opens links in new tabs
- 📝 Easy to configure via JSON
- 🔤 Modern Orbitron font for the title
- 📄 Clean centered footer with MIT license

## Quick Start

1. Clone or download this repository
2. Edit `sites.json` to add your sites
3. Open `index.html` in a browser or deploy to GitHub Pages

## Configuration

Edit `sites.json` to add/modify your sites:

```json
[
  {
    "title": "Your Site Title",
    "description": "Brief description of the site",
    "url": "https://example.com",
    "icon": "🚀"
  }
]
```

### Fields

- `title` (required): The name of your site
- `description` (required): A brief description
- `url` (required): The URL to open when clicked
- `icon` (optional): An emoji icon (defaults to 🌐)

All sites are displayed on a single page for quick access.

## Deployment to GitHub Pages

This project includes a GitHub Actions workflow for automatic deployment.

### Setup

1. Create a new repository on GitHub
2. Push these files to the repository (including the `.github/workflows/deploy.yml` file)
3. Go to your repository **Settings** → **Pages**
4. Under **Build and deployment**, select:
   - **Source**: GitHub Actions
5. Push to the `main` branch to trigger deployment
6. Your site will be available at `https://username.github.io/repository-name/`

The GitHub Actions workflow will automatically deploy your site whenever you push changes to the `main` branch.

## Customization

### Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --primary-bg: #020817;
    --secondary-bg: #0f172a;
    --card-bg: #1e293b;
    --neon-blue: #38bdf8;
    --neon-cyan: #22d3ee;
    --neon-sky: #0ea5e9;
}
```

### Animation Speed

Change the transition speed:

```css
:root {
    --transition-speed: 0.3s;
}
```

## Browser Support

Works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

MIT License - See [LICENSE.md](LICENSE.md) for details.
