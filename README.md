# Grocery List Scanner 🛒

A mobile-first web application that scans photos of handwritten grocery lists and converts them into organized, interactive digital checklists grouped by supermarket section.

![Grocery Scanner](https://img.shields.io/badge/status-ready-green) ![Mobile First](https://img.shields.io/badge/mobile-first-blue) ![PWA](https://img.shields.io/badge/PWA-enabled-purple)

## ✨ Features

- **📷 Scan Handwritten Lists**: Take a photo or upload an image of your handwritten grocery list
- **🤖 AI-Powered OCR**: Uses OpenAI Vision API to accurately read handwritten text
- **🏪 Smart Categorization**: Automatically organizes items by supermarket sections (Produce, Dairy, Meat, etc.)
- **🎯 Confidence Indicators**: Color-coded indicators show how confident the AI is about each item reading
  - 🟢 Green: High confidence
  - 🟡 Yellow: Medium confidence
  - 🔴 Red: Low confidence
- **✅ Interactive Checklist**: Tap to check off items as you shop
- **💾 Persistent Storage**: Your list is saved locally and persists across sessions
- **👤 User Authentication**: Optional account creation for future cloud sync
- **📱 Mobile-Optimized**: Designed for in-store smartphone use with minimal chrome and maximum list visibility
- **⚡ Fast Scanning**: Results typically appear in under 5 seconds

## 🏗️ Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **OpenAI Vision API** - For OCR and handwriting recognition
- **Pydantic** - Data validation
- **python-jose** - JWT authentication

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Vite** - Build tool

## 📁 Project Structure

```
grocery-scanner/
├── backend/
│   ├── app/
│   │   ├── main.py           # FastAPI application entry point
│   │   ├── models/           # Pydantic models
│   │   │   ├── grocery.py    # Grocery item models
│   │   │   └── user.py       # User/auth models
│   │   ├── routers/          # API route handlers
│   │   │   ├── scan.py       # Image scanning endpoints
│   │   │   └── auth.py       # Authentication endpoints
│   │   └── services/         # Business logic
│   │       ├── ocr_service.py    # OCR processing
│   │       └── auth_service.py   # Auth logic
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── hooks/            # Custom React hooks
│   │   ├── services/         # API client & storage
│   │   ├── types/            # TypeScript definitions
│   │   └── App.tsx           # Main application
│   ├── public/
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Python 3.9+
- Node.js 18+
- OpenAI API key

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Set your OpenAI API key:
   ```bash
   export OPENAI_API_KEY="your-api-key-here"
   # Optionally set a custom secret key for JWT:
   export SECRET_KEY="your-secret-key-here"
   ```

5. Run the server:
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Production Build

1. Build the frontend:
   ```bash
   cd frontend
   npm run build
   ```

2. The backend will automatically serve the built frontend from `frontend/dist`

3. Run the production server:
   ```bash
   cd backend
   uvicorn app.main:app --host 0.0.0.0 --port 8000
   ```

## 📱 Usage

1. **Open the app** on your smartphone or desktop browser
2. **Take a photo** of your handwritten grocery list or **upload an image**
3. **Wait for scanning** - the AI will extract and categorize your items
4. **Review the list** - items are organized by store section with confidence indicators
5. **Shop and check off** - tap items to mark them as complete
6. **Clear when done** - use "Clear Checked" or "Clear All" to reset

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/scan/` | Upload and scan a grocery list image |
| `POST` | `/api/auth/register` | Create a new user account |
| `POST` | `/api/auth/login` | Login with username/password |
| `GET` | `/api/auth/me` | Get current authenticated user |
| `GET` | `/api/health` | Health check endpoint |

## 🛒 Grocery Categories

Items are automatically categorized into these store sections:

| Category | Examples |
|----------|----------|
| Produce | Apples, lettuce, tomatoes, onions |
| Dairy | Milk, cheese, yogurt, eggs |
| Meat & Seafood | Chicken, beef, salmon, shrimp |
| Bakery | Bread, bagels, croissants |
| Frozen | Ice cream, frozen vegetables |
| Pantry | Flour, sugar, spices, oil |
| Beverages | Coffee, juice, soda, water |
| Snacks | Chips, crackers, nuts |
| Condiments | Ketchup, mustard, soy sauce |
| Breakfast | Cereal, oatmeal, pancake mix |
| Canned Goods | Soup, beans, tomato sauce |
| Pasta & Grains | Spaghetti, rice, quinoa |
| International | Curry paste, tortillas, miso |
| Health & Beauty | Shampoo, toothpaste, vitamins |
| Household | Paper towels, dish soap, trash bags |
| Baby | Diapers, baby food, formula |
| Pet | Dog food, cat litter, treats |
| Deli | Sliced meats, prepared salads |
| Other | Uncategorized items |

## 🔒 Security

- Passwords are hashed using bcrypt
- JWT tokens for authentication with 7-day expiration
- CORS enabled for cross-origin requests
- Input validation on all endpoints

## 📝 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- OpenAI for the Vision API
- FastAPI for the excellent web framework
- Tailwind CSS for the styling system
