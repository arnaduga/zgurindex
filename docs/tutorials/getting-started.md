# Getting Started with Zgur(L) Index

Welcome! In this tutorial, you'll learn how to set up and customize your own Zgur(L) Index landing page. By the end, you'll have a working landing page with your own custom links displayed in beautiful, animated cards.

## What You'll Learn

- How to set up Zgur(L) Index on your computer
- How to add your own links and customize the content
- How to test your landing page locally
- How to deploy your page to GitHub Pages

## Prerequisites

Before starting, make sure you have:

- A web browser (Chrome, Firefox, Safari, or Edge)
- A text editor (VS Code, Sublime Text, or any code editor)
- Git installed on your computer
- A GitHub account (for deployment)

No programming experience is required! We'll guide you through every step.

## Step 1: Get the Code

First, let's get a copy of Zgur(L) Index on your computer.

### Option A: Download the ZIP

1. Go to the Zgur(L) Index GitHub repository
2. Click the green "Code" button
3. Select "Download ZIP"
4. Extract the ZIP file to a folder on your computer

### Option B: Clone with Git (Recommended)

Open your terminal and run:

```bash
git clone https://github.com/your-username/zgurindex.git
cd zgurindex
```

Great! Now you have all the files on your computer.

## Step 2: Open the Project

1. Open your text editor
2. Use "File > Open Folder" to open the `zgurindex` folder
3. You should see these files:
   - `index.html` - The main page
   - `app.js` - The JavaScript code
   - `styles.css` - The styling
   - `sites.json` - **This is where your links go!**

## Step 3: Add Your First Link

Let's add your first custom link to the landing page.

1. Open the `sites.json` file in your text editor
2. You'll see the existing links. Let's replace them with your own!
3. Here's the structure for a single link:

```json
{
  "title": "My Awesome Tool",
  "description": "A short description of what this tool does",
  "url": "https://example.com",
  "icon": "🚀"
}
```

4. Let's create your first link. Replace the entire content of `sites.json` with:

```json
[
  {
    "title": "Google",
    "description": "The world's most popular search engine",
    "url": "https://google.com",
    "icon": "🔍"
  }
]
```

5. Save the file

**What just happened?** You created a JSON array with one link object. The square brackets `[]` hold all your links, and each link is wrapped in curly braces `{}`.

## Step 4: Test Your Page Locally

Now let's see your page in action!

1. Find the `index.html` file in your file explorer
2. Double-click it to open it in your web browser
3. You should see:
   - The header "Zgur(L) Index"
   - One card with a magnifying glass emoji and "Google"
   - The description below it

If you see this, congratulations! Your landing page is working.

## Step 5: Add More Links

Let's make your landing page more useful by adding multiple links.

1. Open `sites.json` again
2. Add a comma after the first link's closing brace `}`
3. Add another link object. Your file should look like this:

```json
[
  {
    "title": "Google",
    "description": "The world's most popular search engine",
    "url": "https://google.com",
    "icon": "🔍"
  },
  {
    "title": "GitHub",
    "description": "Where developers build software",
    "url": "https://github.com",
    "icon": "🐙"
  },
  {
    "title": "YouTube",
    "description": "Watch and share videos",
    "url": "https://youtube.com",
    "icon": "📺"
  }
]
```

4. Save the file
5. Refresh your browser (press F5 or Cmd+R)

**Important tip:** Make sure you have commas between link objects, but NOT after the last one!

## Step 6: Choose Fun Emojis

Each link can have an emoji icon. Here are some ideas:

- Tools: 🔧 🛠️ ⚙️
- Code: 💻 👨‍💻 📱
- Data: 📊 📈 📉
- Communication: 💬 📧 📞
- Media: 🎵 🎬 📺
- Documents: 📝 📄 📚
- Time: ⏰ ⏱️ 📅

To add an emoji:
1. Search for emojis on [Emojipedia](https://emojipedia.org)
2. Copy the emoji
3. Paste it as the value for `"icon"` in your JSON

## Step 7: Customize the Colors (Optional)

Want to change the blue theme? Let's customize the colors!

1. Open `styles.css`
2. Find these lines at the top (around line 1-10):

```css
:root {
  --primary-color: #1e3a8a;
  --secondary-color: #3b82f6;
  /* ... other variables ... */
}
```

3. Change the color codes:
   - `--primary-color`: The dark background color
   - `--secondary-color`: The accent/glow color
   - `--text-color`: The text color

For example, for a purple theme:

```css
:root {
  --primary-color: #4c1d95;
  --secondary-color: #a78bfa;
}
```

4. Save and refresh your browser!

## Step 8: Deploy to GitHub Pages

Ready to share your landing page with the world? Let's deploy it!

### First-time Setup

1. Make sure your code is in a GitHub repository
2. If you cloned the original repository, create your own:
   - Go to GitHub and create a new repository
   - Name it something like `my-landing-page`
   - Follow the instructions to push your local code

### Enable GitHub Pages

1. Go to your repository on GitHub
2. Click "Settings" at the top
3. Scroll down to "Pages" in the left sidebar
4. Under "Source", select "GitHub Actions"
5. The deployment workflow is already configured!

### Deploy Your Changes

Every time you want to update your live site:

```bash
git add .
git commit -m "Update my links"
git push
```

Wait about 1-2 minutes, then visit:
```
https://your-username.github.io/repository-name/
```

Your landing page is now live on the internet!

## What You've Accomplished

Congratulations! You've:

- ✅ Set up Zgur(L) Index on your computer
- ✅ Added custom links with emojis
- ✅ Tested your page locally
- ✅ Customized the colors (optional)
- ✅ Deployed your page to GitHub Pages

## Next Steps

Now that you have a working landing page, here are some things to try:

1. **Add more links** - Build your personal toolbox
2. **Experiment with colors** - Make it match your style
3. **Customize the header** - Change "Zgur(L) Index" to your name
4. **Share with friends** - Send them your GitHub Pages URL

## Need Help?

- **Page not loading?** Make sure your JSON syntax is correct (commas in the right places!)
- **Links not showing?** Check the browser console (F12) for errors
- **Deployment failed?** Check the Actions tab on GitHub for error messages

## Learn More

- **How-to Guides**: Learn specific tasks like adding custom fonts or animations
- **Reference**: Detailed documentation of the JSON schema and CSS variables
- **Explanation**: Understand how the code works under the hood

Happy building! 🚀
