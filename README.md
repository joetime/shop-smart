# Smart Grocery List Scanner 🛒

A mobile-first web application that scans photos of handwritten grocery lists and converts them into organized, interactive digital checklists grouped by supermarket section.

## Features

✅ **Camera/Upload Integration** - Capture or upload photos of handwritten lists  
✅ **AI-Powered OCR** - Extract items using OpenAI Vision API  
✅ **Smart Categorization** - Automatically sort items by grocery store sections  
✅ **Confidence Indicators** - Visual feedback for OCR accuracy (green/yellow/red)  
✅ **Interactive Checklist** - Tap to check off items as you shop  
✅ **Persistent Storage** - Lists saved in localStorage across sessions  
✅ **User Authentication** - Secure login/signup system  
✅ **Offline Support** - Service worker caching for offline access  
✅ **Mobile-First Design** - Optimized for smartphone use in-store

## Quick Start

### Prerequisites

- A modern web browser (Chrome, Safari, Firefox, Edge)
- An OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Setup

1. **Clone or download this repository**

2. **Serve the application locally**
   
   You can use any static file server. Here are some options:

   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (http-server)
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```

3. **Open in your browser**
   
   Navigate to `http://localhost:8000`

4. **Configure your API key**
   
   - Click the settings icon (⚙️) in the top right
   - Enter your OpenAI API key
   - Save settings

### First Time Use

1. **Sign up or use demo mode**
   - Create an account with email/password
   - Or click "Try Demo Mode" for instant access

2. **Scan a grocery list**
   - Click "Scan Grocery List"
   - Take a photo or upload an image of your handwritten list
   - The app will automatically scan and categorize items

3. **Shop with your list**
   - Items are organized by store section (Produce, Dairy, etc.)
   - Tap items to check them off as you shop
   - Your list is automatically saved

## Grocery Categories

The app organizes items into these sections:

- 🥬 Produce
- 🥛 Dairy
- 🥩 Meat & Seafood
- 🍞 Bakery
- ❄️ Frozen
- 🏺 Pantry
- 🥤 Beverages
- 🍿 Snacks
- 🍯 Condiments
- 🥣 Breakfast
- 🥫 Canned Goods
- 🍝 Pasta & Grains
- 🌮 International
- 🧴 Health & Beauty
- 🧹 Household
- 👶 Baby
- 🐕 Pet
- 🥖 Deli
- 📦 Other

## Technology Stack

- **Frontend**: Vanilla HTML, CSS, JavaScript
- **AI/OCR**: OpenAI Vision API (GPT-4o-mini)
- **Storage**: localStorage API
- **Offline**: Service Worker API
- **PWA**: Web App Manifest

## File Structure

```
.
├── index.html           # Main HTML structure
├── styles.css           # Mobile-first responsive styles
├── app.js              # Core application logic
├── service-worker.js   # Offline caching
├── manifest.json       # PWA configuration
├── README.md           # This file
└── requirements_0_1.md # Original requirements doc
```

## Features in Detail

### FR-1: Upload Image via Camera or File Picker ✅
- Native file input with camera capture on mobile
- Supports all common image formats (JPEG, PNG, HEIC, etc.)

### FR-2: Auto-scan Immediately Upon Upload ✅
- Configurable in settings
- Enabled by default for streamlined UX

### FR-3: OCR Extraction via AI ✅
- Uses OpenAI GPT-4o-mini with vision capabilities
- Processes images in ~2-5 seconds
- Handles various handwriting styles

### FR-4: Categorize Items into Grocery Sections ✅
- 19 predefined categories
- Intelligent keyword matching
- Falls back to "Other" for unrecognized items

### FR-5: Display Confidence Indicators ✅
- Green dot: High confidence (>85%)
- Yellow dot: Medium confidence (70-85%)
- Red dot: Low confidence (<70%)
- Toggleable in settings

### FR-6: Interactive Checklist with Tap-to-Complete ✅
- Large touch targets for easy tapping
- Visual feedback (strikethrough, opacity)
- Instant updates

### FR-7: Persist List in localStorage ✅
- Automatic saving after each change
- Per-user storage (multiple accounts supported)
- Survives browser restarts

### FR-8: Reset/Clear List Functionality ✅
- "New Scan" button to start fresh
- "Clear List" button with confirmation dialog
- Preserves settings and user data

### FR-9: User Authentication ✅
- Email/password authentication
- Demo mode for testing
- Secure local storage
- Per-user grocery lists

## API Usage & Costs

The app uses the OpenAI API with the following characteristics:

- **Model**: GPT-4o-mini (cost-optimized)
- **Typical Cost**: ~$0.01-0.02 per scan
- **Max Tokens**: 1000 per request
- **Rate Limits**: Depends on your OpenAI account tier

**Your API key is stored locally in your browser and never sent to any server except OpenAI's API.**

## Privacy & Security

- ✅ No backend server - runs entirely in browser
- ✅ API keys stored locally only
- ✅ Images are sent only to OpenAI for processing
- ✅ Grocery lists stored locally in browser
- ✅ No tracking or analytics
- ✅ No user data collection

## Browser Compatibility

| Browser | Desktop | Mobile |
|---------|---------|--------|
| Chrome  | ✅      | ✅     |
| Safari  | ✅      | ✅     |
| Firefox | ✅      | ✅     |
| Edge    | ✅      | ✅     |

**Note**: Camera capture works best on mobile devices.

## Troubleshooting

### "Please set your OpenAI API key in settings"
- You need to provide your own API key
- Get one at https://platform.openai.com/api-keys
- Enter it in Settings (⚙️ icon)

### Images not scanning
- Check your API key is valid
- Ensure you have API credits in your OpenAI account
- Try a clearer photo with better lighting
- Check browser console for error messages

### Items categorized incorrectly
- The categorization uses keyword matching
- You can manually edit categories by modifying `GROCERY_CATEGORIES` in `app.js`
- Consider contributing improvements via pull request

### List not saving
- Check if localStorage is enabled in your browser
- Some browsers disable localStorage in private/incognito mode
- Clear browser cache and try again

### App not working offline
- Visit the app once while online to cache resources
- Check if service worker is registered (browser dev tools)
- Some features (OCR) require internet connectivity

## Development

### Local Development

1. Make changes to HTML, CSS, or JS files
2. Refresh browser to see updates
3. Use browser dev tools for debugging

### Service Worker Updates

When updating cached files, increment the version in `service-worker.js`:

```javascript
const CACHE_NAME = 'grocery-scanner-v2'; // Update version number
```

### Customizing Categories

Edit the `GROCERY_CATEGORIES` object in `app.js`:

```javascript
const GROCERY_CATEGORIES = {
    'Your Category': ['keyword1', 'keyword2', 'keyword3'],
    // ... more categories
};
```

## Deployment

### Deploy to Static Hosting

This app can be deployed to any static hosting service:

- **GitHub Pages**: Push to a repository and enable Pages
- **Netlify**: Drag and drop the folder
- **Vercel**: Import repository or use CLI
- **Cloudflare Pages**: Connect repository
- **Firebase Hosting**: Use Firebase CLI

### HTTPS Required

For camera access and service workers, the app must be served over HTTPS in production.

## Future Enhancements

Potential features for future versions:

- [ ] Edit item names and categories
- [ ] Add items manually
- [ ] Share lists with others
- [ ] Multiple lists management
- [ ] Shopping history and analytics
- [ ] Dark mode
- [ ] Voice input
- [ ] Barcode scanning
- [ ] Price tracking
- [ ] Recipe integration
- [ ] Store-specific aisle mapping

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## License

This project is open source and available under the MIT License.

## Credits

Built with:
- [OpenAI Vision API](https://platform.openai.com/docs/guides/vision)
- Modern web standards (HTML5, CSS3, ES6+)
- Progressive Web App technologies

---

**Made with ❤️ for efficient grocery shopping**
