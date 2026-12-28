# Deployment Reference

Technical reference for deploying Zgur(L) Index to various hosting platforms.

## Overview

Zgur(L) Index is a static website requiring no server-side processing, making it compatible with numerous hosting platforms.

## Requirements

### Minimum Requirements

- **Server:** Static file hosting
- **HTTPS:** Optional but recommended
- **Build process:** None required
- **Server-side code:** None
- **Database:** None

### File Structure for Deployment

```
/
├── index.html          # Required
├── app.js              # Required
├── styles.css          # Required
├── sites.json          # Required
├── CNAME               # Optional (custom domain)
└── .nojekyll           # Optional (GitHub Pages)
```

**Total size:** ~15-20 KB (uncompressed)

---

## GitHub Pages (Recommended)

### Method 1: GitHub Actions (Automated)

**Workflow file:** `.github/workflows/deploy.yml`

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Pages
        uses: actions/configure-pages@v4

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: '.'

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

**Trigger:** Automatic on push to `main` branch

**URL Format:** `https://<username>.github.io/<repository>/`

**Configuration:**
1. Go to repository Settings
2. Pages → Source: "GitHub Actions"
3. Push to `main` branch
4. Wait 1-2 minutes

**Build Time:** 30-60 seconds

**Cache:** Browser cache + GitHub CDN

---

### Method 2: Branch-based Deployment

**Steps:**
1. Settings → Pages
2. Source: "Deploy from a branch"
3. Branch: `main` / `/(root)`
4. Save

**Note:** Less flexible than GitHub Actions.

---

### Custom Domain on GitHub Pages

**DNS Configuration:**

For subdomain (`links.example.com`):
```
Type: CNAME
Name: links
Value: <username>.github.io
```

For apex domain (`example.com`):
```
Type: A
Name: @
Value: 185.199.108.153
Value: 185.199.109.153
Value: 185.199.110.153
Value: 185.199.111.153
```

**CNAME File:**

Create `/CNAME`:
```
links.example.com
```

**HTTPS:** Automatic via Let's Encrypt (enable in settings)

**See:** [How-to: Add Custom Domain](/docs/how-to/add-custom-domain.md)

---

## Vercel

### Deployment Steps

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Production:**
   ```bash
   vercel --prod
   ```

### Configuration File

`vercel.json`:
```json
{
  "version": 2,
  "public": true,
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=3600, must-revalidate"
        }
      ]
    }
  ]
}
```

**URL:** `https://<project>.vercel.app`

**Custom Domain:** Configure in Vercel dashboard

**Build Time:** 10-20 seconds

**Features:**
- Automatic HTTPS
- Global CDN
- Instant rollbacks
- Preview deployments

---

## Netlify

### Deployment Methods

**Method 1: Drag & Drop**
1. Go to [Netlify Drop](https://app.netlify.com/drop)
2. Drag project folder
3. Get instant URL

**Method 2: Git Integration**
1. Connect GitHub repository
2. Build settings:
   - Build command: (none)
   - Publish directory: `/`
3. Deploy

**Method 3: Netlify CLI**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Configuration File

`netlify.toml`:
```toml
[build]
  publish = "."

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    Cache-Control = "public, max-age=3600"
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
```

**URL:** `https://<sitename>.netlify.app`

**Build Time:** 10-30 seconds

**Features:**
- Automatic HTTPS
- Instant cache invalidation
- Form handling (if needed later)
- Split testing

---

## Cloudflare Pages

### Deployment Steps

1. **Connect Git:**
   - Log in to Cloudflare
   - Pages → Create a project
   - Connect GitHub repository

2. **Build Settings:**
   - Framework preset: None
   - Build command: (empty)
   - Build output directory: `/`

3. **Deploy:** Automatic on push

### Configuration File

`_headers`:
```
/*
  Cache-Control: public, max-age=3600
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
```

**URL:** `https://<project>.pages.dev`

**Build Time:** 20-40 seconds

**Features:**
- Cloudflare CDN (200+ locations)
- DDoS protection
- Web analytics
- Unlimited bandwidth

---

## AWS S3 + CloudFront

### S3 Bucket Setup

```bash
# Create bucket
aws s3 mb s3://zgurindex

# Enable static hosting
aws s3 website s3://zgurindex \
  --index-document index.html

# Upload files
aws s3 sync . s3://zgurindex \
  --exclude ".git/*" \
  --exclude "README.md"

# Set public read
aws s3api put-bucket-policy \
  --bucket zgurindex \
  --policy '{
    "Version": "2012-10-17",
    "Statement": [{
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::zgurindex/*"
    }]
  }'
```

### CloudFront Distribution

```bash
aws cloudfront create-distribution \
  --origin-domain-name zgurindex.s3.amazonaws.com \
  --default-root-object index.html
```

**URL:** `https://<id>.cloudfront.net`

**Cost:** ~$0.50-2/month (low traffic)

**Cache TTL:** 86400 seconds (1 day)

---

## Self-Hosted (Apache/Nginx)

### Apache Configuration

`.htaccess`:
```apache
# Enable HTTPS redirect
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Cache static files
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/html "access plus 1 hour"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType application/json "access plus 1 hour"
</IfModule>

# Security headers
Header set X-Frame-Options "DENY"
Header set X-Content-Type-Options "nosniff"
Header set Referrer-Policy "strict-origin-when-cross-origin"
```

**Upload via FTP/SFTP:**
```bash
scp -r * user@server:/var/www/html/
```

---

### Nginx Configuration

`/etc/nginx/sites-available/zgurindex`:
```nginx
server {
  listen 80;
  listen [::]:80;
  server_name links.example.com;

  # Redirect to HTTPS
  return 301 https://$server_name$request_uri;
}

server {
  listen 443 ssl http2;
  listen [::]:443 ssl http2;
  server_name links.example.com;

  # SSL configuration
  ssl_certificate /etc/letsencrypt/live/links.example.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/links.example.com/privkey.pem;

  root /var/www/zgurindex;
  index index.html;

  # Cache static files
  location ~* \.(css|js|json)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
  }

  location / {
    try_files $uri $uri/ =404;
    expires 1h;
    add_header Cache-Control "public, must-revalidate";
  }

  # Security headers
  add_header X-Frame-Options "DENY";
  add_header X-Content-Type-Options "nosniff";
  add_header Referrer-Policy "strict-origin-when-cross-origin";
}
```

**Enable site:**
```bash
ln -s /etc/nginx/sites-available/zgurindex /etc/nginx/sites-enabled/
nginx -t
systemctl reload nginx
```

---

## Performance Optimization

### Compression

**Gzip (Apache):**
```apache
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json
</IfModule>
```

**Gzip (Nginx):**
```nginx
gzip on;
gzip_types text/html text/css application/javascript application/json;
gzip_min_length 1000;
```

**Brotli (Nginx):**
```nginx
brotli on;
brotli_types text/html text/css application/javascript application/json;
```

**Savings:** 70-80% size reduction

---

### Caching Headers

**Aggressive caching:**
```
Cache-Control: public, max-age=31536000, immutable
```

**Moderate caching:**
```
Cache-Control: public, max-age=3600, must-revalidate
```

**No caching (HTML):**
```
Cache-Control: no-cache, must-revalidate
```

---

### CDN Integration

**Cloudflare:**
1. Add site to Cloudflare
2. Update nameservers
3. Enable "Auto Minify" (HTML, CSS, JS)
4. Enable Brotli compression
5. Set Browser Cache TTL

**Benefits:**
- Global CDN
- DDoS protection
- SSL/TLS
- Analytics

---

## Environment-Specific Configuration

### Development

```bash
# Local server
python3 -m http.server 8000
# OR
npx serve
```

**URL:** `http://localhost:8000`

**No build needed**

---

### Staging

Use branch-based deployments:
- `main` → Production
- `staging` → Staging environment

**Vercel:**
```bash
vercel --scope staging
```

**Netlify:**
```bash
netlify deploy # Preview
netlify deploy --prod # Production
```

---

### Production

**Checklist:**
- ✅ HTTPS enabled
- ✅ Custom domain configured
- ✅ Compression enabled
- ✅ Caching configured
- ✅ Security headers set
- ✅ Analytics added (optional)
- ✅ Error monitoring (optional)

---

## Rollback Procedures

### GitHub Pages

```bash
git revert HEAD
git push
```

**Time:** 1-2 minutes

---

### Vercel

```bash
vercel rollback
```

Or via dashboard: Deployments → Select previous → Promote to Production

---

### Netlify

Dashboard → Deploys → Select previous → Publish deploy

---

## Monitoring

### Uptime Monitoring

**Services:**
- UptimeRobot (free)
- Pingdom
- StatusCake

**Endpoint:** `https://your-domain.com`

**Frequency:** 5 minutes

---

### Performance Monitoring

**Tools:**
- Google Lighthouse
- WebPageTest
- GTmetrix

**Metrics:**
- First Contentful Paint (FCP): < 1.8s
- Largest Contentful Paint (LCP): < 2.5s
- Total Blocking Time (TBT): < 200ms
- Cumulative Layout Shift (CLS): < 0.1

---

## Troubleshooting

### 404 Errors

**GitHub Pages:**
- Ensure `index.html` is in root
- Check repository visibility (public)

**Vercel/Netlify:**
- Check publish directory setting

---

### HTTPS Not Working

**GitHub Pages:**
- Enable "Enforce HTTPS" in settings
- Wait 10-30 minutes for certificate

**Custom Domain:**
- Verify DNS propagation
- Check CNAME file exists

---

### Slow Load Times

**Solutions:**
- Enable compression (Gzip/Brotli)
- Use CDN
- Set proper cache headers
- Optimize `sites.json` size

---

## Related Documentation

- [How-to: Add Custom Domain](/docs/how-to/add-custom-domain.md)
- [GitHub Pages Documentation](https://docs.github.com/pages)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
