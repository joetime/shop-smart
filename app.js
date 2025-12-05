// ===========================
// Global State Management
// ===========================

const AppState = {
    currentUser: null,
    groceryList: [],
    settings: {
        apiKey: '',
        autoScan: true,
        showConfidence: true
    },
    uploadedImage: null
};

// ===========================
// Grocery Categories
// ===========================

const GROCERY_CATEGORIES = {
    'Produce': ['fruit', 'vegetable', 'lettuce', 'tomato', 'potato', 'onion', 'banana', 'apple', 'orange', 'carrot', 'broccoli', 'spinach', 'cucumber', 'pepper', 'mushroom', 'berries', 'melon', 'grapes', 'avocado', 'celery'],
    'Dairy': ['milk', 'cheese', 'yogurt', 'butter', 'cream', 'eggs', 'sour cream', 'cottage cheese', 'ice cream'],
    'Meat & Seafood': ['chicken', 'beef', 'pork', 'fish', 'salmon', 'shrimp', 'turkey', 'bacon', 'sausage', 'steak', 'ground beef', 'lamb', 'ham'],
    'Bakery': ['bread', 'bagels', 'rolls', 'croissant', 'muffin', 'cake', 'pastry', 'tortillas', 'pita'],
    'Frozen': ['frozen', 'ice cream', 'frozen pizza', 'frozen vegetables', 'frozen fruit', 'popsicle', 'frozen dinner', 'frozen waffles'],
    'Pantry': ['flour', 'sugar', 'oil', 'vinegar', 'spices', 'baking soda', 'baking powder', 'vanilla', 'salt', 'pepper'],
    'Beverages': ['water', 'juice', 'soda', 'coffee', 'tea', 'beer', 'wine', 'milk', 'sports drink', 'energy drink'],
    'Snacks': ['chips', 'crackers', 'cookies', 'candy', 'popcorn', 'pretzels', 'nuts', 'trail mix', 'granola bars'],
    'Condiments': ['ketchup', 'mustard', 'mayo', 'mayonnaise', 'salsa', 'hot sauce', 'soy sauce', 'bbq sauce', 'ranch', 'dressing'],
    'Breakfast': ['cereal', 'oatmeal', 'pancake mix', 'syrup', 'breakfast bars', 'pop tarts', 'waffles'],
    'Canned Goods': ['beans', 'soup', 'tomatoes', 'tuna', 'corn', 'peas', 'tomato sauce', 'chicken broth', 'beef broth'],
    'Pasta & Grains': ['pasta', 'rice', 'noodles', 'quinoa', 'couscous', 'spaghetti', 'macaroni'],
    'International': ['salsa', 'tortillas', 'taco shells', 'curry', 'sushi', 'ramen', 'coconut milk', 'soy sauce'],
    'Health & Beauty': ['shampoo', 'soap', 'toothpaste', 'deodorant', 'lotion', 'tissues', 'toilet paper', 'vitamins'],
    'Household': ['paper towels', 'cleaning supplies', 'laundry detergent', 'dish soap', 'trash bags', 'aluminum foil', 'plastic wrap'],
    'Baby': ['diapers', 'wipes', 'baby food', 'formula', 'baby lotion'],
    'Pet': ['dog food', 'cat food', 'pet treats', 'cat litter', 'pet supplies'],
    'Deli': ['deli meat', 'sliced cheese', 'rotisserie chicken', 'prepared salad', 'deli'],
    'Other': []
};

// ===========================
// Utility Functions
// ===========================

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function saveToLocalStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error('Failed to save to localStorage:', error);
        showToast('Failed to save data', 'error');
    }
}

function loadFromLocalStorage(key, defaultValue = null) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : defaultValue;
    } catch (error) {
        console.error('Failed to load from localStorage:', error);
        return defaultValue;
    }
}

// ===========================
// Authentication Module
// ===========================

const AuthModule = {
    users: loadFromLocalStorage('users', {}),
    
    init() {
        const authForm = document.getElementById('auth-form');
        const authTabs = document.querySelectorAll('.auth-tab');
        const demoBtn = document.getElementById('demo-mode');
        
        authTabs.forEach(tab => {
            tab.addEventListener('click', () => this.switchTab(tab));
        });
        
        authForm.addEventListener('submit', (e) => this.handleAuth(e));
        demoBtn.addEventListener('click', () => this.loginDemo());
        
        // Check if user is already logged in
        const savedUser = loadFromLocalStorage('currentUser');
        if (savedUser) {
            AppState.currentUser = savedUser;
            this.showApp();
        }
    },
    
    switchTab(clickedTab) {
        const tabs = document.querySelectorAll('.auth-tab');
        tabs.forEach(tab => tab.classList.remove('active'));
        clickedTab.classList.add('active');
        
        const isSignup = clickedTab.dataset.tab === 'signup';
        const submitBtn = document.querySelector('.btn-auth .btn-text');
        submitBtn.textContent = isSignup ? 'Sign Up' : 'Login';
    },
    
    async handleAuth(e) {
        e.preventDefault();
        
        const email = document.getElementById('auth-email').value;
        const password = document.getElementById('auth-password').value;
        const isSignup = document.querySelector('.auth-tab.active').dataset.tab === 'signup';
        const submitBtn = document.querySelector('.btn-auth');
        
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 800));
        
        if (isSignup) {
            if (this.users[email]) {
                showToast('Email already registered', 'error');
            } else {
                this.users[email] = { email, password, createdAt: new Date().toISOString() };
                saveToLocalStorage('users', this.users);
                showToast('Account created successfully!', 'success');
                this.login(email);
            }
        } else {
            if (this.users[email] && this.users[email].password === password) {
                this.login(email);
            } else {
                showToast('Invalid email or password', 'error');
            }
        }
        
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
    },
    
    login(email) {
        const user = { email, loginAt: new Date().toISOString() };
        AppState.currentUser = user;
        saveToLocalStorage('currentUser', user);
        this.showApp();
    },
    
    loginDemo() {
        const demoUser = { email: 'demo@example.com', demo: true };
        AppState.currentUser = demoUser;
        saveToLocalStorage('currentUser', demoUser);
        this.showApp();
    },
    
    logout() {
        AppState.currentUser = null;
        localStorage.removeItem('currentUser');
        this.showAuth();
    },
    
    showApp() {
        document.getElementById('auth-screen').classList.add('hidden');
        document.getElementById('app-screen').classList.remove('hidden');
        AppModule.init();
    },
    
    showAuth() {
        document.getElementById('auth-screen').classList.remove('hidden');
        document.getElementById('app-screen').classList.add('hidden');
    }
};

// ===========================
// Main App Module
// ===========================

const AppModule = {
    init() {
        this.loadSettings();
        this.loadGroceryList();
        this.setupEventListeners();
        this.render();
    },
    
    loadSettings() {
        AppState.settings = loadFromLocalStorage('settings', AppState.settings);
        
        // Update settings form
        document.getElementById('api-key').value = AppState.settings.apiKey || '';
        document.getElementById('auto-scan').checked = AppState.settings.autoScan;
        document.getElementById('show-confidence').checked = AppState.settings.showConfidence;
    },
    
    loadGroceryList() {
        const savedList = loadFromLocalStorage(`groceryList_${AppState.currentUser.email}`, []);
        AppState.groceryList = savedList;
    },
    
    saveGroceryList() {
        saveToLocalStorage(`groceryList_${AppState.currentUser.email}`, AppState.groceryList);
        this.render();
    },
    
    setupEventListeners() {
        // Header actions
        document.getElementById('settings-btn').addEventListener('click', () => this.openSettings());
        document.getElementById('logout-btn').addEventListener('click', () => this.handleLogout());
        
        // Upload
        document.getElementById('upload-btn').addEventListener('click', () => {
            document.getElementById('image-input').click();
        });
        document.getElementById('image-input').addEventListener('change', (e) => this.handleImageUpload(e));
        
        // Preview actions
        document.getElementById('cancel-scan').addEventListener('click', () => this.cancelScan());
        document.getElementById('confirm-scan').addEventListener('click', () => this.scanImage());
        
        // List actions
        document.getElementById('new-scan-btn').addEventListener('click', () => this.newScan());
        document.getElementById('clear-list-btn').addEventListener('click', () => this.clearList());
        
        // Settings modal
        document.querySelector('.modal-close').addEventListener('click', () => this.closeSettings());
        document.getElementById('save-settings').addEventListener('click', () => this.saveSettings());
        
        // Close modal on background click
        document.getElementById('settings-modal').addEventListener('click', (e) => {
            if (e.target.id === 'settings-modal') this.closeSettings();
        });
    },
    
    handleImageUpload(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (event) => {
            AppState.uploadedImage = event.target.result;
            document.getElementById('preview-img').src = event.target.result;
            document.getElementById('upload-section').querySelector('.upload-container').classList.add('hidden');
            document.getElementById('image-preview').classList.remove('hidden');
            
            // Auto-scan if enabled
            if (AppState.settings.autoScan) {
                setTimeout(() => this.scanImage(), 500);
            }
        };
        reader.readAsDataURL(file);
    },
    
    cancelScan() {
        AppState.uploadedImage = null;
        document.getElementById('image-preview').classList.add('hidden');
        document.getElementById('upload-section').querySelector('.upload-container').classList.remove('hidden');
        document.getElementById('image-input').value = '';
    },
    
    async scanImage() {
        if (!AppState.settings.apiKey) {
            showToast('Please set your OpenAI API key in settings', 'warning');
            this.openSettings();
            return;
        }
        
        // Show loading state
        document.getElementById('image-preview').classList.add('hidden');
        document.getElementById('scanning-loader').classList.remove('hidden');
        
        try {
            const items = await this.performOCR(AppState.uploadedImage);
            AppState.groceryList = items;
            this.saveGroceryList();
            
            // Show success
            showToast(`Found ${items.length} items!`, 'success');
            
            // Hide upload section, show list
            document.getElementById('upload-section').classList.add('hidden');
            document.getElementById('list-section').classList.remove('hidden');
            
        } catch (error) {
            console.error('Scan error:', error);
            showToast('Failed to scan image. Please try again.', 'error');
            this.cancelScan();
        } finally {
            document.getElementById('scanning-loader').classList.add('hidden');
        }
    },
    
    async performOCR(imageData) {
        try {
            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${AppState.settings.apiKey}`
                },
                body: JSON.stringify({
                    model: 'gpt-4o-mini',
                    messages: [
                        {
                            role: 'user',
                            content: [
                                {
                                    type: 'text',
                                    text: 'Extract all grocery items from this handwritten list. Return ONLY a JSON array where each item has: name (string), confidence (0-1 number representing OCR confidence). Be generous with confidence unless text is truly unclear. Example: [{"name":"milk","confidence":0.95},{"name":"bread","confidence":0.8}]'
                                },
                                {
                                    type: 'image_url',
                                    image_url: {
                                        url: imageData
                                    }
                                }
                            ]
                        }
                    ],
                    max_tokens: 1000
                })
            });
            
            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error?.message || 'API request failed');
            }
            
            const data = await response.json();
            const content = data.choices[0].message.content;
            
            // Parse JSON response
            let items = [];
            try {
                // Try to extract JSON from response
                const jsonMatch = content.match(/\[[\s\S]*\]/);
                if (jsonMatch) {
                    items = JSON.parse(jsonMatch[0]);
                } else {
                    items = JSON.parse(content);
                }
            } catch (e) {
                console.error('Failed to parse response:', content);
                throw new Error('Invalid response format from API');
            }
            
            // Add category and ID to each item
            return items.map((item, index) => ({
                id: Date.now() + index,
                name: item.name,
                confidence: item.confidence || 0.8,
                category: this.categorizeItem(item.name),
                completed: false
            }));
            
        } catch (error) {
            console.error('OCR Error:', error);
            throw error;
        }
    },
    
    categorizeItem(itemName) {
        const lowerName = itemName.toLowerCase();
        
        for (const [category, keywords] of Object.entries(GROCERY_CATEGORIES)) {
            if (category === 'Other') continue;
            
            for (const keyword of keywords) {
                if (lowerName.includes(keyword) || keyword.includes(lowerName)) {
                    return category;
                }
            }
        }
        
        return 'Other';
    },
    
    newScan() {
        document.getElementById('list-section').classList.add('hidden');
        document.getElementById('upload-section').classList.remove('hidden');
        document.getElementById('upload-section').querySelector('.upload-container').classList.remove('hidden');
        AppState.uploadedImage = null;
        document.getElementById('image-input').value = '';
    },
    
    clearList() {
        if (confirm('Are you sure you want to clear your entire list?')) {
            AppState.groceryList = [];
            this.saveGroceryList();
            this.newScan();
            showToast('List cleared', 'success');
        }
    },
    
    toggleItem(itemId) {
        const item = AppState.groceryList.find(i => i.id === itemId);
        if (item) {
            item.completed = !item.completed;
            this.saveGroceryList();
        }
    },
    
    openSettings() {
        document.getElementById('settings-modal').classList.remove('hidden');
    },
    
    closeSettings() {
        document.getElementById('settings-modal').classList.add('hidden');
    },
    
    saveSettings() {
        AppState.settings.apiKey = document.getElementById('api-key').value;
        AppState.settings.autoScan = document.getElementById('auto-scan').checked;
        AppState.settings.showConfidence = document.getElementById('show-confidence').checked;
        
        saveToLocalStorage('settings', AppState.settings);
        this.closeSettings();
        showToast('Settings saved', 'success');
    },
    
    handleLogout() {
        if (confirm('Are you sure you want to logout?')) {
            AuthModule.logout();
        }
    },
    
    render() {
        if (AppState.groceryList.length === 0) {
            document.getElementById('list-section').classList.add('hidden');
            return;
        }
        
        // Update stats
        const completed = AppState.groceryList.filter(i => i.completed).length;
        const remaining = AppState.groceryList.length - completed;
        document.getElementById('items-remaining').textContent = `${remaining} item${remaining !== 1 ? 's' : ''}`;
        document.getElementById('items-completed').textContent = `${completed} done`;
        
        // Group items by category
        const grouped = {};
        AppState.groceryList.forEach(item => {
            if (!grouped[item.category]) {
                grouped[item.category] = [];
            }
            grouped[item.category].push(item);
        });
        
        // Render categories
        const container = document.getElementById('grocery-categories');
        container.innerHTML = '';
        
        // Define category order
        const categoryOrder = Object.keys(GROCERY_CATEGORIES);
        
        categoryOrder.forEach(categoryName => {
            const items = grouped[categoryName];
            if (!items || items.length === 0) return;
            
            const categoryEl = this.createCategoryElement(categoryName, items);
            container.appendChild(categoryEl);
        });
    },
    
    createCategoryElement(categoryName, items) {
        const categoryEl = document.createElement('div');
        categoryEl.className = 'category';
        
        const completedCount = items.filter(i => i.completed).length;
        
        categoryEl.innerHTML = `
            <div class="category-header">
                <h3>
                    ${categoryName}
                    <span class="category-badge">${completedCount}/${items.length}</span>
                </h3>
                <span class="category-toggle">▼</span>
            </div>
            <div class="category-items"></div>
        `;
        
        const itemsContainer = categoryEl.querySelector('.category-items');
        items.forEach(item => {
            const itemEl = this.createItemElement(item);
            itemsContainer.appendChild(itemEl);
        });
        
        // Toggle category
        categoryEl.querySelector('.category-header').addEventListener('click', () => {
            categoryEl.classList.toggle('collapsed');
        });
        
        return categoryEl;
    },
    
    createItemElement(item) {
        const itemEl = document.createElement('div');
        itemEl.className = `grocery-item ${item.completed ? 'completed' : ''}`;
        
        let confidenceClass = 'confidence-high';
        if (item.confidence < 0.7) confidenceClass = 'confidence-low';
        else if (item.confidence < 0.85) confidenceClass = 'confidence-medium';
        
        const confidenceIndicator = AppState.settings.showConfidence 
            ? `<div class="confidence-indicator ${confidenceClass}" title="Confidence: ${Math.round(item.confidence * 100)}%"></div>`
            : '';
        
        itemEl.innerHTML = `
            <div class="item-checkbox">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
            </div>
            <div class="item-content">
                <div class="item-name">${item.name}</div>
            </div>
            ${confidenceIndicator}
        `;
        
        itemEl.addEventListener('click', () => {
            this.toggleItem(item.id);
        });
        
        return itemEl;
    }
};

// ===========================
// Service Worker Registration
// ===========================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
            .then(registration => {
                console.log('Service Worker registered:', registration);
            })
            .catch(error => {
                console.log('Service Worker registration failed:', error);
            });
    });
}

// ===========================
// App Initialization
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    AuthModule.init();
});
