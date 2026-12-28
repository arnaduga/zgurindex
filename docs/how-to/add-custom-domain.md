# How to Add a Custom Domain

Set up your Zgur(L) Index landing page on your own domain name (e.g., `links.yourdomain.com`) instead of the default GitHub Pages URL.

## Prerequisites

- Zgur(L) Index deployed to GitHub Pages
- A domain name you own
- Access to your domain's DNS settings

## Choose Your Setup

You have two options:

- **Root domain**: `yourdomain.com`
- **Subdomain**: `links.yourdomain.com` (recommended)

This guide covers the subdomain setup, which is most common for landing pages.

## Step 1: Configure DNS Settings

### Access Your DNS Provider

1. Log in to your domain registrar (GoDaddy, Namecheap, Cloudflare, etc.)
2. Find the DNS settings or DNS management page

### Add a CNAME Record

Create a new DNS record with these values:

| Field | Value |
|-------|-------|
| Type | CNAME |
| Name | links (or your preferred subdomain) |
| Value | `your-username.github.io` |
| TTL | 3600 (or default) |

**Example:**
```
Type: CNAME
Name: links
Value: johndoe.github.io
TTL: 3600
```

### Save the DNS Record

Click "Save" or "Add Record" in your DNS provider's interface.

**Note:** DNS changes can take 1-48 hours to propagate, but usually happen within a few hours.

## Step 2: Configure GitHub Pages

### Add Custom Domain to GitHub

1. Go to your GitHub repository
2. Click **Settings** (top menu)
3. Click **Pages** (left sidebar)
4. Under "Custom domain", enter your domain:
   ```
   links.yourdomain.com
   ```
5. Click **Save**

### Wait for DNS Check

GitHub will verify your DNS settings. This may take a few minutes.

You'll see a message:
- ✅ "DNS check successful" - Good to go!
- ⚠️ "DNS check in progress" - Wait a bit
- ❌ "DNS check failed" - Review your DNS settings

## Step 3: Enable HTTPS

Once the DNS check is successful:

1. Stay on the GitHub Pages settings page
2. Check the box: **Enforce HTTPS**
3. Wait 10-30 minutes for the SSL certificate to be issued

**Important:** Don't enable HTTPS until the DNS check succeeds, or it will fail.

## Step 4: Add CNAME File (Automatic)

GitHub automatically creates a `CNAME` file in your repository when you save the custom domain.

If it doesn't appear, create it manually:

1. In your repository root, create a file named `CNAME` (no extension)
2. Add your domain as the only content:
   ```
   links.yourdomain.com
   ```
3. Commit the file

This ensures your custom domain persists after deployments.

## Step 5: Test Your Domain

### Check DNS Propagation

Use a DNS lookup tool to verify your CNAME record:

```bash
nslookup links.yourdomain.com
```

Or use an online tool: [DNS Checker](https://dnschecker.org)

You should see it pointing to `your-username.github.io`.

### Visit Your Domain

Open your browser and go to:
```
https://links.yourdomain.com
```

You should see your Zgur(L) Index landing page!

## Troubleshooting

### DNS Check Failed

**Problem:** GitHub says "DNS check failed"

**Solutions:**
1. Verify your CNAME record is correct
   - Name: `links` (not `links.yourdomain.com`)
   - Value: `your-username.github.io` (not the repo URL)
2. Wait longer - DNS can take up to 48 hours
3. Clear your DNS cache:
   ```bash
   # Windows
   ipconfig /flushdns

   # Mac
   sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder

   # Linux
   sudo systemd-resolve --flush-caches
   ```

### HTTPS Not Working

**Problem:** "Certificate error" or "Not secure" warning

**Solutions:**
1. Make sure you enabled "Enforce HTTPS" in GitHub Pages settings
2. Wait 10-30 minutes for the SSL certificate to be issued
3. Try visiting the site in an incognito/private window
4. If it persists after 24 hours, uncheck and re-check "Enforce HTTPS"

### Domain Shows 404

**Problem:** Domain loads but shows GitHub 404 page

**Solutions:**
1. Verify the `CNAME` file exists in your repository root
2. Make sure the CNAME file contains only your domain (no `https://` or trailing slash)
3. Re-deploy your site:
   ```bash
   git commit --allow-empty -m "Trigger rebuild"
   git push
   ```

### Old GitHub Pages URL Redirects

**Problem:** Someone visits `your-username.github.io/repo-name` instead of your custom domain

**Solution:** GitHub automatically redirects to your custom domain once configured. No action needed!

## Using a Root Domain (Alternative)

If you want to use `yourdomain.com` instead of `links.yourdomain.com`:

### DNS Configuration

Instead of a CNAME, add these A records:

```
Type: A, Name: @, Value: 185.199.108.153
Type: A, Name: @, Value: 185.199.109.153
Type: A, Name: @, Value: 185.199.110.153
Type: A, Name: @, Value: 185.199.111.153
```

### GitHub Configuration

In GitHub Pages settings, enter:
```
yourdomain.com
```

Follow the same steps for HTTPS as above.

## Expected Results

After completing these steps:

- ✅ Your landing page is accessible at `links.yourdomain.com`
- ✅ HTTPS is enabled with a valid SSL certificate
- ✅ The old GitHub Pages URL redirects to your custom domain
- ✅ The `CNAME` file ensures persistence across deployments

## Next Steps

- **How to Set Up Email Forwarding**: Use your custom domain for email
- **How to Add Analytics**: Track visitors to your custom domain
- **How to Use Cloudflare**: Add CDN and additional security

## Related Documentation

- [GitHub Pages Custom Domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)
- [Reference: Deployment Configuration](/docs/reference/deployment.md)