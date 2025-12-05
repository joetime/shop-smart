'use strict';

(function () {
  const STORAGE_KEY = 'smartGrocery.list.v1';
  const AUTH_KEY = 'smartGrocery.auth.v1';
  const PASSCODE = 'SHOPSMART';

  const CATEGORIES = [
    'Produce',
    'Dairy',
    'Meat & Seafood',
    'Bakery',
    'Frozen',
    'Pantry',
    'Beverages',
    'Snacks',
    'Condiments',
    'Breakfast',
    'Canned Goods',
    'Pasta & Grains',
    'International',
    'Health & Beauty',
    'Household',
    'Baby',
    'Pet',
    'Deli',
    'Other'
  ];

  const CATEGORY_KEYWORDS = {
    Produce: ['apple', 'banana', 'berry', 'spinach', 'kale', 'carrot', 'cabbage', 'lettuce', 'greens', 'broccoli', 'pepper', 'onion', 'garlic', 'potato', 'grape', 'herb', 'cilantro', 'parsley', 'lime', 'lemon'],
    Dairy: ['milk', 'cheese', 'yogurt', 'butter', 'cream', 'egg', 'mozzarella', 'cheddar', 'sour cream', 'cottage'],
    'Meat & Seafood': ['chicken', 'beef', 'pork', 'steak', 'salmon', 'shrimp', 'turkey', 'ham', 'bacon', 'sausage', 'tuna'],
    Bakery: ['bread', 'bagel', 'bun', 'roll', 'tortilla', 'croissant', 'muffin'],
    Frozen: ['frozen', 'ice cream', 'popsicle', 'veggies', 'pizza', 'fries'],
    Pantry: ['flour', 'sugar', 'salt', 'peppercorn', 'oil', 'vinegar', 'spice', 'sauce', 'broth', 'stock'],
    Beverages: ['juice', 'soda', 'coffee', 'tea', 'water', 'wine', 'beer', 'kombucha'],
    Snacks: ['chips', 'cracker', 'cookie', 'granola', 'trail mix', 'protein bar'],
    Condiments: ['ketchup', 'mustard', 'mayo', 'relish', 'bbq', 'hot sauce', 'dressing'],
    Breakfast: ['cereal', 'oat', 'pancake', 'waffle', 'bacon', 'egg', 'bagel'],
    'Canned Goods': ['canned', 'beans', 'soup', 'corn', 'peas', 'tomato'],
    'Pasta & Grains': ['pasta', 'spaghetti', 'rice', 'quinoa', 'noodle'],
    International: ['tortilla', 'soy', 'miso', 'curry', 'tamari'],
    'Health & Beauty': ['vitamin', 'soap', 'shampoo', 'conditioner', 'toothpaste', 'lotion'],
    Household: ['detergent', 'cleaner', 'trash bag', 'foil', 'wrap', 'sponge', 'towel'],
    Baby: ['diaper', 'wipes', 'formula', 'puree'],
    Pet: ['dog', 'cat', 'kibble', 'litter', 'treat'],
    Deli: ['salami', 'prosciutto', 'cheddar', 'swiss', 'sliced', 'hummus'],
    Other: []
  };

  const dom = {
    fileInput: document.getElementById('photo-input'),
    previewContainer: document.querySelector('.upload-preview'),
    previewImg: document.getElementById('preview-img'),
    uploadTargetBody: document.querySelector('.upload-target__body'),
    scanStatus: document.querySelector('[data-scan-status]'),
    scanStatusText: document.querySelector('.scan-status__text'),
    progressBar: document.querySelector('.progress__bar'),
    listRoot: document.getElementById('list-root'),
    emptyState: document.querySelector('[data-empty-state]'),
    resetBtn: document.getElementById('reset-btn'),
    logoutBtn: document.getElementById('logout-btn'),
    authOverlay: document.querySelector('[data-auth-overlay]'),
    authForm: document.getElementById('auth-form'),
    authEmail: document.getElementById('auth-email'),
    authPasscode: document.getElementById('auth-passcode'),
    authPill: document.querySelector('[data-auth-summary]')
  };

  let state = loadState();
  let auth = loadAuth();

  init();

  function init() {
    renderAuthSummary();
    toggleAuthOverlay(!auth);
    syncAuthControls();
    renderList();
    attachEvents();
    registerServiceWorker();
  }

  function attachEvents() {
    dom.fileInput.addEventListener('change', handleFileChange);
    dom.listRoot.addEventListener('change', handleToggleItem);
    dom.resetBtn.addEventListener('click', handleReset);
    dom.logoutBtn.addEventListener('click', handleLogout);
    dom.authForm.addEventListener('submit', handleAuthSubmit);
    dom.authPill.addEventListener('click', () => toggleAuthOverlay(true));
  }

  async function handleFileChange(event) {
    if (!auth) {
      toggleAuthOverlay(true);
      return;
    }

    const input = event.target;
    const file = input.files && input.files[0];
    if (!file) return;

    showPreview(file);
    updateScanStatus('Scanning handwriting…', 5);

    try {
      const items = await runOcr(file);
      if (!items.length) {
        updateScanStatus('No readable text found. Try better lighting.', 0, true);
        return;
      }
      mergeItems(items);
      updateScanStatus(`Added ${items.length} item${items.length === 1 ? '' : 's'}`, 100, true);
    } catch (error) {
      console.error(error);
      updateScanStatus('Scan failed. Please retry with a clearer photo.', 0, true);
    } finally {
      input.value = '';
    }
  }

  async function runOcr(file) {
    if (typeof Tesseract === 'undefined') {
      throw new Error('OCR engine failed to load.');
    }

    const { data } = await Tesseract.recognize(file, 'eng', {
      logger: ({ status, progress }) => {
        const pct = Math.round(progress * 100);
        updateScanStatus(status === 'recognizing text' ? 'Recognizing text…' : 'Analyzing image…', pct);
      }
    });

    const lines = data?.lines ?? [];

    return lines
      .map((line, index) => ({
        text: sanitizeLine(line.text),
        confidence: Math.round(line.confidence ?? 0),
        order: index
      }))
      .filter((line) => line.text.length)
      .map(({ text, confidence }, index) => ({
        id: `${Date.now()}-${index}`,
        label: toTitleCase(text),
        raw: text,
        confidence: confidence || 50,
        category: resolveCategory(text),
        checked: false
      }));
  }

  function mergeItems(newItems) {
    const existingMap = new Map(state.items.map((item) => [item.label.toLowerCase(), item]));

    newItems.forEach((incoming) => {
      const key = incoming.label.toLowerCase();
      if (existingMap.has(key)) {
        const current = existingMap.get(key);
        current.confidence = incoming.confidence;
        current.category = incoming.category;
        current.checked = current.checked && incoming.checked;
      } else {
        state.items.push(incoming);
        existingMap.set(key, incoming);
      }
    });

    state.lastUpdated = new Date().toISOString();
    saveState();
    renderList();
  }

  function renderList() {
    const hasItems = state.items.length > 0;
    dom.emptyState.style.display = hasItems ? 'none' : 'block';
    dom.listRoot.innerHTML = '';

    if (!hasItems) {
      return;
    }

    const grouped = groupItems();

    CATEGORIES.forEach((category) => {
      const bucket = grouped.get(category);
      if (!bucket || !bucket.length) return;

      const section = document.createElement('section');
      section.className = 'category-card';
      section.innerHTML = `
        <div class="category-card__header">
          <h3>${category}</h3>
          <span class="badge">${bucket.length}</span>
        </div>
      `;

      bucket.forEach((item) => {
        const row = document.createElement('label');
        row.className = `list-item ${item.checked ? 'list-item--done' : ''}`;
        row.innerHTML = `
          <div class="list-item__main">
            <input type="checkbox" ${item.checked ? 'checked' : ''} data-item-id="${item.id}" />
            <p class="list-item__name">${escapeHtml(item.label)}</p>
          </div>
          <span class="confidence ${confidenceClass(item.confidence)}">${item.confidence}%</span>
        `;
        section.appendChild(row);
      });

      dom.listRoot.appendChild(section);
    });
  }

  function groupItems() {
    const grouped = new Map();
    CATEGORIES.forEach((category) => grouped.set(category, []));

    state.items
      .slice()
      .sort((a, b) => {
        if (a.checked === b.checked) {
          return a.label.localeCompare(b.label);
        }
        return a.checked ? 1 : -1;
      })
      .forEach((item) => {
        const bucket = grouped.get(item.category) ?? grouped.get('Other');
        bucket.push(item);
      });

    return grouped;
  }

  function handleToggleItem(event) {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    const id = target.getAttribute('data-item-id');
    if (!id) return;

    const item = state.items.find((entry) => entry.id === id);
    if (!item) return;

    item.checked = target.checked;
    saveState();
    renderList();
  }

  function handleReset() {
    if (!state.items.length) return;
    if (!window.confirm('Clear your grocery list?')) return;
    state.items = [];
    state.lastUpdated = null;
    saveState();
    renderList();
  }

  function showPreview(file) {
    const objectUrl = URL.createObjectURL(file);
    dom.previewImg.src = objectUrl;
    dom.previewContainer.hidden = false;
    dom.previewImg.onload = () => URL.revokeObjectURL(objectUrl);
  }

  function updateScanStatus(message, progress = 0, isComplete = false) {
    dom.scanStatus.hidden = false;
    dom.scanStatusText.textContent = message;
    dom.progressBar.style.width = `${progress}%`;

    if (isComplete) {
      setTimeout(() => {
        dom.scanStatus.hidden = true;
        dom.progressBar.style.width = '0%';
      }, 2000);
    }
  }

  function resolveCategory(text) {
    const lower = text.toLowerCase();
    for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
      if (keywords.some((term) => lower.includes(term))) {
        return category;
      }
    }
    return 'Other';
  }

  function sanitizeLine(str = '') {
    return str.replace(/[^\w\s&'-]/gi, ' ').replace(/\s+/g, ' ').trim();
  }

  function toTitleCase(str) {
    return str
      .toLowerCase()
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]);
  }

  function confidenceClass(score) {
    if (score >= 80) return 'confidence--high';
    if (score >= 60) return 'confidence--medium';
    return 'confidence--low';
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { items: [], lastUpdated: null };
      const parsed = JSON.parse(raw);
      return {
        items: Array.isArray(parsed.items) ? parsed.items : [],
        lastUpdated: parsed.lastUpdated ?? null
      };
    } catch (error) {
      console.warn('Failed to parse stored list', error);
      return { items: [], lastUpdated: null };
    }
  }

  function saveAuth() {
    if (auth) {
      localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
    } else {
      localStorage.removeItem(AUTH_KEY);
    }
  }

  function loadAuth() {
    try {
      const raw = localStorage.getItem(AUTH_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      console.warn('Failed to parse auth state', error);
      return null;
    }
  }

  function handleAuthSubmit(event) {
    event.preventDefault();
    const email = dom.authEmail.value.trim();
    const passcode = dom.authPasscode.value.trim().toUpperCase();

    if (!email || passcode !== PASSCODE) {
      dom.authPasscode.setCustomValidity('Incorrect passcode. Use SHOPSMART.');
      dom.authPasscode.reportValidity();
      return;
    }

    dom.authPasscode.setCustomValidity('');
    auth = {
      email,
      signedInAt: new Date().toISOString()
    };
    saveAuth();
    toggleAuthOverlay(false);
    renderAuthSummary();
    syncAuthControls();
  }

  function toggleAuthOverlay(show) {
    if (show) {
      dom.authOverlay.removeAttribute('hidden');
    } else {
      dom.authOverlay.setAttribute('hidden', '');
    }
  }

  function syncAuthControls() {
    const signedIn = Boolean(auth);
    dom.fileInput.disabled = !signedIn;
    dom.logoutBtn.disabled = !signedIn;
    dom.resetBtn.disabled = !signedIn;
    if (dom.uploadTargetBody) {
      dom.uploadTargetBody.classList.toggle('upload-target--disabled', !signedIn);
    }
  }

  function handleLogout() {
    auth = null;
    saveAuth();
    toggleAuthOverlay(true);
    renderAuthSummary();
    syncAuthControls();
  }

  function renderAuthSummary() {
    if (!dom.authPill) return;
    if (auth) {
      dom.authPill.textContent = `Signed in as ${auth.email}`;
    } else {
      dom.authPill.textContent = 'Signed out · tap to unlock your smart list';
    }
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('./sw.js').catch((err) => console.warn('SW registration failed', err));
  }
})();
