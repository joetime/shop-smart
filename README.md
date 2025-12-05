# Grocery List Scanner

A mobile-first web application that scans photos of handwritten grocery lists and converts them into organized, interactive digital checklists grouped by supermarket section.

## Features

✅ **Image Upload** - Take photos with your camera or upload from your device  
✅ **Auto-Scan** - Automatically processes images upon upload (no extra click needed)  
✅ **OCR Extraction** - Uses Tesseract.js for text recognition from handwritten lists  
✅ **Smart Categorization** - Automatically groups items by store section (Produce, Dairy, Meat, etc.)  
✅ **Confidence Indicators** - Visual indicators (green/yellow/red) show OCR confidence levels  
✅ **Interactive Checklist** - Tap to check off items as you shop  
✅ **Persistent Storage** - Lists saved in localStorage and persist across sessions  
✅ **User Authentication** - Simple authentication system for personalized lists  
✅ **Offline Support** - Works offline as a Progressive Web App (PWA)  
✅ **Mobile-First Design** - Optimized for smartphone use in-store  

## Grocery Categories

The app automatically categorizes items into 19 store sections:
- Produce
- Dairy
- Meat & Seafood
- Bakery
- Frozen
- Pantry
- Beverages
- Snacks
- Condiments
- Breakfast
- Canned Goods
- Pasta & Grains
- International
- Health & Beauty
- Household
- Baby
- Pet
- Deli
- Other

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Technology Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tesseract.js** - OCR for text extraction
- **PWA** - Progressive Web App support for offline functionality

## Usage

1. **Get Started**: Click "Get Started" to create a user account (stored locally)
2. **Upload Image**: Tap the upload area or use the camera/file buttons to select a grocery list image
3. **Auto-Scan**: The app automatically scans and extracts items (usually takes 2-5 seconds)
4. **Review Items**: Items are organized by store section with confidence indicators
5. **Shop**: Tap items to check them off as you shop
6. **Persist**: Your list is automatically saved and will be there when you return

## Performance

- Scan results typically appear in <5 seconds
- Optimized for mobile devices with minimal vertical chrome
- Offline-first design with service worker caching

## Browser Support

Works best on modern browsers with camera API support:
- Chrome/Edge (recommended)
- Safari (iOS 11+)
- Firefox

## PWA Icons

For full PWA functionality, add icon files to the `public` directory:
- `icon-192.png` (192x192 pixels)
- `icon-512.png` (512x512 pixels)

You can generate these using any image editor or online PWA icon generator. The app will work without these icons, but they enhance the install experience.

## License

MIT
