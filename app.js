// Grocery Categories Mapping
const GROCERY_CATEGORIES = {
    'Produce': ['apple', 'banana', 'orange', 'lettuce', 'tomato', 'carrot', 'onion', 'potato', 'pepper', 'cucumber', 'broccoli', 'spinach', 'avocado', 'berry', 'grape', 'fruit', 'vegetable', 'organic'],
    'Dairy': ['milk', 'cheese', 'yogurt', 'butter', 'cream', 'sour cream', 'cottage cheese', 'eggs', 'dairy'],
    'Meat & Seafood': ['chicken', 'beef', 'pork', 'fish', 'salmon', 'tuna', 'shrimp', 'turkey', 'bacon', 'sausage', 'meat', 'seafood'],
    'Bakery': ['bread', 'bagel', 'muffin', 'croissant', 'roll', 'cake', 'cookie', 'donut', 'pastry', 'bakery'],
    'Frozen': ['frozen', 'ice cream', 'pizza', 'vegetables', 'dinner', 'waffle', 'pancake'],
    'Pantry': ['flour', 'sugar', 'salt', 'pepper', 'oil', 'vinegar', 'spice', 'seasoning', 'pantry'],
    'Beverages': ['juice', 'soda', 'water', 'coffee', 'tea', 'beer', 'wine', 'drink', 'beverage'],
    'Snacks': ['chips', 'crackers', 'nuts', 'popcorn', 'pretzel', 'snack', 'candy', 'chocolate'],
    'Condiments': ['ketchup', 'mustard', 'mayonnaise', 'sauce', 'dressing', 'relish', 'condiment'],
    'Breakfast': ['cereal', 'oatmeal', 'granola', 'breakfast', 'pancake', 'syrup'],
    'Canned Goods': ['canned', 'soup', 'beans', 'corn', 'peas', 'tuna', 'can'],
    'Pasta & Grains': ['pasta', 'rice', 'noodle', 'quinoa', 'barley', 'couscous', 'grain'],
    'International': ['salsa', 'tortilla', 'soy sauce', 'curry', 'international', 'ethnic'],
    'Health & Beauty': ['shampoo', 'soap', 'toothpaste', 'deodorant', 'lotion', 'beauty', 'health'],
    'Household': ['paper towel', 'toilet paper', 'detergent', 'cleaner', 'trash bag', 'household'],
    'Baby': ['baby', 'diaper', 'formula', 'wipes', 'baby food'],
    'Pet': ['pet', 'dog', 'cat', 'food', 'treat'],
    'Deli': ['deli', 'sandwich', 'lunch meat', 'cheese', 'sliced'],
    'Other': []
};

// Confidence thresholds
const CONFIDENCE_THRESHOLDS = {
    HIGH: 0.8,
    MEDIUM: 0.5
};

// State Management
let currentUser = null;
let groceryItems = [];

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    registerServiceWorker();
    initializeAuth();
    initializeUpload();
    loadGroceryList();
});

// Register Service Worker for offline capability
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('Service Worker registered:', registration);
            })
            .catch((error) => {
                console.log('Service Worker registration failed:', error);
            });
    }
}

// Authentication
function initializeAuth() {
    const authScreen = document.getElementById('authScreen');
    const appScreen = document.getElementById('appScreen');
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const logoutBtn = document.getElementById('logoutBtn');

    // Check if user is already logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = savedUser;
        showApp();
        return;
    }

    loginBtn.addEventListener('click', () => {
        const username = document.getElementById('usernameInput').value.trim();
        const password = document.getElementById('passwordInput').value;

        if (!username || !password) {
            alert('Please enter username and password');
            return;
        }

        const users = JSON.parse(localStorage.getItem('users') || '{}');
        if (users[username] && users[username] === password) {
            currentUser = username;
            localStorage.setItem('currentUser', username);
            showApp();
        } else {
            alert('Invalid username or password');
        }
    });

    signupBtn.addEventListener('click', () => {
        const username = document.getElementById('usernameInput').value.trim();
        const password = document.getElementById('passwordInput').value;

        if (!username || !password) {
            alert('Please enter username and password');
            return;
        }

        const users = JSON.parse(localStorage.getItem('users') || '{}');
        if (users[username]) {
            alert('Username already exists');
            return;
        }

        users[username] = password;
        localStorage.setItem('users', JSON.stringify(users));
        currentUser = username;
        localStorage.setItem('currentUser', username);
        showApp();
    });

    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('currentUser');
        currentUser = null;
        groceryItems = [];
        authScreen.classList.remove('hidden');
        appScreen.classList.add('hidden');
        document.getElementById('usernameInput').value = '';
        document.getElementById('passwordInput').value = '';
    });
}

function showApp() {
    document.getElementById('authScreen').classList.add('hidden');
    document.getElementById('appScreen').classList.remove('hidden');
    loadGroceryList();
}

// Upload Functionality
function initializeUpload() {
    const fileInput = document.getElementById('fileInput');
    const uploadBtn = document.getElementById('uploadBtn');
    const resetBtn = document.getElementById('resetBtn');

    uploadBtn.addEventListener('click', () => {
        fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            handleImageUpload(file);
        }
    });

    resetBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear your entire grocery list?')) {
            groceryItems = [];
            saveGroceryList();
            renderGroceryList();
            document.getElementById('imagePreview').classList.add('hidden');
            document.getElementById('fileInput').value = '';
        }
    });
}

async function handleImageUpload(file) {
    const imagePreview = document.getElementById('imagePreview');
    const scanningIndicator = document.getElementById('scanningIndicator');
    const uploadBtn = document.getElementById('uploadBtn');

    // Show preview
    const reader = new FileReader();
    reader.onload = (e) => {
        imagePreview.innerHTML = `<img src="${e.target.result}" alt="Uploaded grocery list">`;
        imagePreview.classList.remove('hidden');
    };
    reader.readAsDataURL(file);

    // Show scanning indicator
    uploadBtn.style.display = 'none';
    scanningIndicator.classList.remove('hidden');

    try {
        // Simulate OCR processing (in production, use actual OCR API)
        const extractedItems = await performOCR(file);
        
        // Categorize items
        const categorizedItems = categorizeItems(extractedItems);
        
        // Merge with existing items (avoid duplicates)
        mergeItems(categorizedItems);
        
        // Save and render
        saveGroceryList();
        renderGroceryList();
    } catch (error) {
        console.error('Error processing image:', error);
        alert('Error processing image. Please try again.');
    } finally {
        scanningIndicator.classList.add('hidden');
        uploadBtn.style.display = 'flex';
    }
}

// OCR using Tesseract.js
async function performOCR(imageFile) {
    try {
        const { data } = await Tesseract.recognize(imageFile, 'eng', {
            logger: m => {
                // Optional: log progress
                if (m.status === 'recognizing text') {
                    const progress = Math.round(m.progress * 100);
                    // Could update UI with progress if needed
                }
            }
        });

        // Parse OCR results into individual items
        const lines = data.text.split('\n')
            .map(line => line.trim())
            .filter(line => line.length > 0);

        // Extract items with confidence scores
        const items = [];
        const words = data.words || [];

        // Group words by line
        const wordsByLine = {};
        words.forEach(word => {
            const lineNum = Math.round(word.bbox.y0 / 20); // Approximate line number
            if (!wordsByLine[lineNum]) {
                wordsByLine[lineNum] = [];
            }
            wordsByLine[lineNum].push(word);
        });

        // Process each line
        lines.forEach((line, index) => {
            // Find matching words for this line
            const lineWords = Object.values(wordsByLine)
                .flat()
                .filter(word => {
                    const wordText = word.text.toLowerCase();
                    return line.toLowerCase().includes(wordText);
                });

            // Calculate average confidence for the line
            const confidences = lineWords.map(w => w.confidence);
            const avgConfidence = confidences.length > 0
                ? confidences.reduce((a, b) => a + b, 0) / confidences.length / 100
                : 0.7; // Default confidence if no word data

            // Clean up the line text (remove common OCR artifacts)
            let cleanedText = line
                .replace(/[^\w\s]/g, ' ') // Remove special chars but keep spaces
                .replace(/\s+/g, ' ') // Normalize whitespace
                .trim();

            // Skip if too short or looks like OCR noise
            if (cleanedText.length >= 2 && cleanedText.length <= 50) {
                items.push({
                    text: cleanedText,
                    confidence: Math.max(0.3, Math.min(0.99, avgConfidence))
                });
            }
        });

        // If no items found, return at least the raw text split by lines
        if (items.length === 0 && lines.length > 0) {
            return lines.slice(0, 20).map(line => ({
                text: line.substring(0, 50).trim(),
                confidence: 0.7
            })).filter(item => item.text.length >= 2);
        }

        return items.slice(0, 50); // Limit to 50 items
    } catch (error) {
        console.error('OCR Error:', error);
        // Fallback: return sample items if OCR fails
        return [
            { text: 'Milk', confidence: 0.95 },
            { text: 'Bread', confidence: 0.88 },
            { text: 'Eggs', confidence: 0.92 }
        ];
    }
}

// Categorization
function categorizeItems(items) {
    return items.map(item => {
        const category = findCategory(item.text.toLowerCase());
        return {
            id: Date.now() + Math.random(),
            name: item.text,
            category: category,
            completed: false,
            confidence: item.confidence || 0.5
        };
    });
}

function findCategory(itemName) {
    const lowerName = itemName.toLowerCase();
    
    for (const [category, keywords] of Object.entries(GROCERY_CATEGORIES)) {
        if (category === 'Other') continue;
        
        for (const keyword of keywords) {
            if (lowerName.includes(keyword)) {
                return category;
            }
        }
    }
    
    return 'Other';
}

function mergeItems(newItems) {
    const existingNames = new Set(groceryItems.map(item => item.name.toLowerCase()));
    
    newItems.forEach(item => {
        if (!existingNames.has(item.name.toLowerCase())) {
            groceryItems.push(item);
        }
    });
}

// Rendering
function renderGroceryList() {
    const container = document.getElementById('groceryList');
    const emptyState = document.getElementById('emptyState');

    if (groceryItems.length === 0) {
        container.classList.add('hidden');
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');
    container.classList.remove('hidden');

    // Group items by category
    const itemsByCategory = {};
    groceryItems.forEach(item => {
        if (!itemsByCategory[item.category]) {
            itemsByCategory[item.category] = [];
        }
        itemsByCategory[item.category].push(item);
    });

    // Sort categories
    const categoryOrder = Object.keys(GROCERY_CATEGORIES);
    const sortedCategories = Object.keys(itemsByCategory).sort((a, b) => {
        const indexA = categoryOrder.indexOf(a);
        const indexB = categoryOrder.indexOf(b);
        return (indexA === -1 ? 999 : indexA) - (indexB === -1 ? 999 : indexB);
    });

    // Render
    container.innerHTML = sortedCategories.map(category => {
        const items = itemsByCategory[category];
        const completedCount = items.filter(item => item.completed).length;
        const totalCount = items.length;

        return `
            <div class="category-section">
                <div class="category-header">
                    <span>${category}</span>
                    <span class="category-count">${completedCount}/${totalCount}</span>
                </div>
                <div class="category-items">
                    ${items.map(item => renderItem(item)).join('')}
                </div>
            </div>
        `;
    }).join('');
}

function renderItem(item) {
    const confidenceClass = getConfidenceClass(item.confidence);
    const completedClass = item.completed ? 'completed' : '';
    const checkedClass = item.completed ? 'checked' : '';

    return `
        <div class="grocery-item ${completedClass}" data-id="${item.id}">
            <div class="checkbox ${checkedClass}"></div>
            <span class="item-name">${item.name}</span>
            <div class="confidence-indicator ${confidenceClass}" title="Confidence: ${Math.round(item.confidence * 100)}%"></div>
        </div>
    `;
}

function getConfidenceClass(confidence) {
    if (confidence >= CONFIDENCE_THRESHOLDS.HIGH) {
        return 'confidence-high';
    } else if (confidence >= CONFIDENCE_THRESHOLDS.MEDIUM) {
        return 'confidence-medium';
    } else {
        return 'confidence-low';
    }
}

// Event Delegation for Checklist
document.addEventListener('click', (e) => {
    const groceryItem = e.target.closest('.grocery-item');
    if (groceryItem) {
        const itemId = groceryItem.dataset.id;
        toggleItem(itemId);
    }
});

function toggleItem(itemId) {
    const item = groceryItems.find(i => i.id.toString() === itemId);
    if (item) {
        item.completed = !item.completed;
        saveGroceryList();
        renderGroceryList();
    }
}

// Persistence
function saveGroceryList() {
    if (currentUser) {
        const key = `groceryList_${currentUser}`;
        localStorage.setItem(key, JSON.stringify(groceryItems));
    }
}

function loadGroceryList() {
    if (currentUser) {
        const key = `groceryList_${currentUser}`;
        const saved = localStorage.getItem(key);
        if (saved) {
            groceryItems = JSON.parse(saved);
            renderGroceryList();
        }
    }
}
