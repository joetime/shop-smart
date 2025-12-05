# Deployment Guide

This guide covers deploying the Smart Grocery List Scanner to various hosting platforms.

## Pre-Deployment Checklist

- [ ] Test app thoroughly locally
- [ ] Generate app icons (`generate-icons.html`)
- [ ] Update `manifest.json` with your domain
- [ ] Verify all links work
- [ ] Test on multiple devices/browsers
- [ ] Prepare OpenAI API key instructions for users

## Deployment Options

### 1. GitHub Pages (Free, Easy)

**Pros:** Free, simple, integrates with GitHub  
**Cons:** Public repositories only (for free tier), HTTPS automatic

**Steps:**

1. **Create GitHub Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/grocery-scanner.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to repository Settings
   - Scroll to "Pages" section
   - Source: Deploy from branch
   - Branch: `main` / `root`
   - Save

3. **Access Your App**
   - URL: `https://YOUR_USERNAME.github.io/grocery-scanner/`
   - May take a few minutes to deploy

4. **Custom Domain (Optional)**
   - Add CNAME file with your domain
   - Configure DNS settings
   - Enable HTTPS in GitHub settings

### 2. Netlify (Free, Beginner-Friendly)

**Pros:** Free tier, easy, automatic HTTPS, continuous deployment  
**Cons:** None for this use case

**Steps:**

1. **Sign Up**
   - Go to https://netlify.com
   - Sign up with GitHub/GitLab/Email

2. **Deploy via Drag & Drop**
   - Click "Add new site" → "Deploy manually"
   - Drag your project folder
   - Done! URL provided instantly

3. **OR Deploy via Git**
   - Click "Add new site" → "Import existing project"
   - Connect GitHub repository
   - Auto-deploys on every push

4. **Custom Domain**
   - Site settings → Domain management
   - Add custom domain
   - Follow DNS instructions

**netlify.toml** (optional, for build settings):
```toml
[build]
  publish = "."
  
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 3. Vercel (Free, Developer-Friendly)

**Pros:** Fast, free, great performance, automatic HTTPS  
**Cons:** None for this project

**Steps:**

1. **Install Vercel CLI** (optional)
   ```bash
   npm i -g vercel
   ```

2. **Deploy via CLI**
   ```bash
   vercel
   ```
   Follow prompts, done!

3. **OR Deploy via Git**
   - Go to https://vercel.com
   - Import repository
   - Deploy automatically

4. **Custom Domain**
   - Project settings → Domains
   - Add domain
   - Configure DNS

**vercel.json** (optional):
```json
{
  "version": 2,
  "routes": [
    { "handle": "filesystem" },
    { "src": "/(.*)", "dest": "/index.html" }
  ]
}
```

### 4. Cloudflare Pages (Free, Fast)

**Pros:** Free, extremely fast CDN, unlimited bandwidth  
**Cons:** Slightly more complex setup

**Steps:**

1. **Sign Up**
   - Go to https://pages.cloudflare.com
   - Create account

2. **Create Project**
   - Click "Create a project"
   - Connect Git repository
   - Build settings:
     - Build command: (leave empty)
     - Build output: /
   - Deploy

3. **Custom Domain**
   - Project settings → Custom domains
   - Add domain
   - Cloudflare handles DNS automatically

### 5. Firebase Hosting (Free, Google)

**Pros:** Free tier, reliable, Google infrastructure  
**Cons:** Requires Firebase CLI

**Steps:**

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login**
   ```bash
   firebase login
   ```

3. **Initialize**
   ```bash
   firebase init hosting
   ```
   - Choose "Use existing project" or create new
   - Public directory: `.` (current directory)
   - Configure as single-page app: No
   - Don't overwrite index.html

4. **Deploy**
   ```bash
   firebase deploy
   ```

5. **Custom Domain**
   - Firebase Console → Hosting
   - Add custom domain
   - Follow DNS instructions

### 6. Surge (Free, Super Simple)

**Pros:** Simplest deployment ever, free  
**Cons:** Basic features only

**Steps:**

1. **Install Surge**
   ```bash
   npm install -g surge
   ```

2. **Deploy**
   ```bash
   surge
   ```
   - Follow prompts
   - Choose domain or get random one
   - Done!

### 7. AWS S3 + CloudFront (Paid, Scalable)

**Pros:** Scalable, professional, full control  
**Cons:** Costs money, more complex

**High-level steps:**
1. Create S3 bucket
2. Enable static website hosting
3. Upload files
4. Create CloudFront distribution
5. Configure custom domain with Route 53
6. Enable HTTPS with ACM certificate

(See AWS documentation for detailed steps)

## Post-Deployment

### 1. Test Your Deployment

- [ ] Visit your deployed URL
- [ ] Test authentication
- [ ] Upload and scan a test image
- [ ] Test on mobile device
- [ ] Verify HTTPS is working
- [ ] Test camera capture (requires HTTPS)
- [ ] Check service worker registration

### 2. Update Manifest

Update `manifest.json` with your actual domain:

```json
{
  "start_url": "https://yourdomain.com/",
  "scope": "https://yourdomain.com/"
}
```

### 3. Add Your Icons

Replace placeholder icons:
- Generate icons using `generate-icons.html`
- Name them `icon-192.png` and `icon-512.png`
- Upload to root directory
- Verify they load correctly

### 4. Configure CSP (Optional)

Add Content Security Policy header for security:

**Netlify** (_headers file):
```
/*
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https://api.openai.com
```

**Vercel** (vercel.json):
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Content-Security-Policy",
          "value": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https://api.openai.com"
        }
      ]
    }
  ]
}
```

### 5. Set Up Analytics (Optional)

**Simple Analytics** (privacy-friendly):
```html
<!-- Add to index.html before </body> -->
<script async defer src="https://scripts.simpleanalyticscdn.com/latest.js"></script>
```

**Google Analytics**:
```html
<!-- Add to index.html in <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### 6. Add Monitoring (Optional)

Use services like:
- **Sentry** for error tracking
- **LogRocket** for session replay
- **Pingdom** for uptime monitoring

### 7. Create Environment-Specific Settings

For production, consider:
- Separate API key management
- Rate limiting
- Error reporting
- Usage analytics

## Domain Configuration

### Buying a Domain

Recommended registrars:
- **Namecheap** - $8-12/year
- **Google Domains** - $12/year
- **Cloudflare** - At-cost pricing

### DNS Configuration

Typical DNS records for custom domain:

**For Netlify/Vercel/Cloudflare:**
```
Type: A
Name: @
Value: [IP from provider]

Type: CNAME
Name: www
Value: [your-site].netlify.app
```

**For GitHub Pages:**
```
Type: A
Name: @
Value: 185.199.108.153
Value: 185.199.109.153
Value: 185.199.110.153
Value: 185.199.111.153

Type: CNAME
Name: www
Value: yourusername.github.io
```

## SSL/HTTPS

All recommended platforms provide free HTTPS via Let's Encrypt automatically.

**Important:** Camera capture requires HTTPS in production!

## Performance Optimization

### 1. Minimize Files (Optional)

```bash
# Install minification tools
npm install -g html-minifier clean-css-cli uglify-js

# Minify HTML
html-minifier --collapse-whitespace --remove-comments index.html -o index.min.html

# Minify CSS
cleancss -o styles.min.css styles.css

# Minify JS
uglifyjs app.js -o app.min.js
```

### 2. Optimize Images

- Compress icons with tools like TinyPNG
- Use WebP format where possible
- Lazy load images

### 3. Enable Caching

Most platforms enable caching automatically. If using custom server, add cache headers:

```
Cache-Control: public, max-age=31536000, immutable
```

## Troubleshooting Deployment

### Service Worker Not Working

- Verify served over HTTPS
- Check browser console for errors
- Unregister old service workers in DevTools

### Camera Not Working

- Must be served over HTTPS (localhost HTTP is OK for dev)
- Check browser permissions
- Test on actual mobile device

### Icons Not Loading

- Verify paths in manifest.json
- Check file names match exactly
- Clear cache and hard reload

### API Calls Failing

- Check CORS settings
- Verify API key is set
- Check browser console for errors

## Scaling Considerations

If your app becomes popular:

1. **API Key Management**
   - Use backend to proxy OpenAI requests
   - Implement rate limiting
   - Add usage tracking

2. **Database**
   - Move from localStorage to real database
   - Consider Firebase, Supabase, or custom backend

3. **User Management**
   - Implement real authentication
   - Use Auth0, Firebase Auth, or similar

4. **Caching**
   - Cache OCR results
   - Reduce API calls

## Cost Estimates

### Free Tier (Typical Personal Use)

- **Hosting**: $0 (Netlify/Vercel/GitHub Pages)
- **Domain**: $10-15/year (optional)
- **OpenAI API**: $1-5/month (100-500 scans)
- **Total**: ~$1-5/month

### Moderate Usage (100 users)

- **Hosting**: $0 (still free tier)
- **Domain**: $10-15/year
- **OpenAI API**: $50-200/month
- **Total**: ~$50-200/month

## Backup & Disaster Recovery

- Keep repository backed up in Git
- Export user lists regularly (add export feature)
- Document deployment process
- Keep API keys secure and backed up

## Legal Considerations

Add pages for:
- Privacy Policy
- Terms of Service
- Cookie Policy (if using analytics)

Use generators:
- https://getterms.io
- https://www.privacypolicies.com

---

**Deployment Complete! 🚀**

Your app is now live and ready for users worldwide!
