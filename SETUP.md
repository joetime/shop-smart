# Setup Guide

## Quick Setup (5 minutes)

### Step 1: Get Your OpenAI API Key

1. Go to https://platform.openai.com/api-keys
2. Sign up or log in
3. Click "Create new secret key"
4. Copy the key (it starts with `sk-`)
5. **Important**: Add credits to your account at https://platform.openai.com/settings/organization/billing

### Step 2: Start a Local Server

Choose one method:

**Option A: Python** (if you have Python installed)
```bash
# In the project directory
python -m http.server 8000
# or for Python 2
python -m SimpleHTTPServer 8000
```

**Option B: Node.js** (if you have Node installed)
```bash
npx http-server
# or
npx serve
```

**Option C: PHP** (if you have PHP installed)
```bash
php -S localhost:8000
```

**Option D: VS Code**
- Install "Live Server" extension
- Right-click `index.html` → "Open with Live Server"

### Step 3: Open in Browser

1. Navigate to `http://localhost:8000`
2. You should see the login screen

### Step 4: Configure the App

1. Click "Try Demo Mode" (or sign up with any email/password)
2. Click the settings icon (⚙️) in the top right
3. Paste your OpenAI API key
4. Enable/disable preferences
5. Click "Save Settings"

### Step 5: Test It Out

1. Click "Scan Grocery List"
2. Upload a photo of a handwritten list (or use the test image below)
3. Wait for processing (~3-5 seconds)
4. Your list appears organized by category!

## Creating Test Images

### Quick Test List

Write this on paper and take a photo:

```
milk
eggs
bread
chicken
apples
carrots
yogurt
cheese
pasta
tomatoes
```

### Or Create a Digital Test

1. Open a notes app or text editor
2. Write a grocery list
3. Take a screenshot
4. Upload that screenshot

## Generating App Icons

1. Open `generate-icons.html` in your browser
2. Click the download buttons to save both icons:
   - `icon-192.png`
   - `icon-512.png`
3. These enable PWA installation

## Troubleshooting

### "Failed to scan image"

**Check your API key**
- Settings → verify key is correct
- Visit https://platform.openai.com/api-keys to regenerate if needed

**Check your API credits**
- Go to https://platform.openai.com/settings/organization/billing
- Add credits if balance is $0

**Check the image**
- Image should be clear and readable
- Try better lighting or a different angle
- JPG, PNG, and most image formats work

### "Please set your OpenAI API key"

- Click Settings (⚙️)
- Enter your API key
- Click Save Settings

### Camera not working

- Use HTTPS in production (camera requires secure context)
- On localhost, HTTP is fine
- Check browser permissions for camera access

### Can't see app on mobile

**To test on your phone:**

1. Find your computer's local IP address:
   - **Windows**: `ipconfig` (look for IPv4)
   - **Mac/Linux**: `ifconfig` or `ip addr`

2. Start server and note the port (e.g., 8000)

3. On your phone's browser, visit:
   ```
   http://YOUR_COMPUTER_IP:8000
   ```
   Example: `http://192.168.1.100:8000`

4. Make sure phone and computer are on same WiFi network

### Service Worker Issues

- First visit requires internet to cache files
- After first visit, works offline except for scanning (needs API)
- In dev tools: Application → Service Workers → Unregister to reset

## Next Steps

### Deploy to Production

See deployment section in README.md for:
- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages

### Customize Categories

Edit `GROCERY_CATEGORIES` in `app.js` to add/modify sections.

### Enhance OCR Prompt

Modify the prompt in `performOCR()` function in `app.js` for better results with your specific handwriting style.

## Cost Estimate

- **Model**: GPT-4o-mini
- **Cost per scan**: ~$0.01-0.02
- **100 scans**: ~$1-2
- Very affordable for personal use!

## Privacy Note

- Your API key is stored in your browser only
- Images are sent to OpenAI API for processing
- No data is sent to any other server
- No tracking or analytics
- All lists stored locally in your browser

## Need Help?

- Check the main README.md for detailed documentation
- Review the troubleshooting section
- Check browser console for error messages (F12)
- Verify API key and credits at OpenAI dashboard

---

**You're all set! Happy shopping! 🛒**
