# Contributing to Smart Grocery List Scanner

Thank you for your interest in contributing! This document provides guidelines for contributing to this project.

## Ways to Contribute

- 🐛 Report bugs
- 💡 Suggest new features
- 📝 Improve documentation
- 🔧 Submit bug fixes
- ✨ Add new features
- 🎨 Improve UI/UX
- 🧪 Add tests

## Getting Started

1. **Fork the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/grocery-scanner.git
   cd grocery-scanner
   ```

2. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow the code style guidelines below
   - Test your changes thoroughly
   - Update documentation if needed

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "Add: Brief description of changes"
   ```

5. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request**
   - Go to the original repository
   - Click "New Pull Request"
   - Select your branch
   - Describe your changes

## Code Style Guidelines

### JavaScript

```javascript
// Use ES6+ features
const items = [...groceryList];

// Use descriptive variable names
const totalItemCount = items.length;
const completedItemCount = items.filter(i => i.completed).length;

// Add comments for complex logic
// Calculate confidence level based on OCR score
const confidenceLevel = score > 0.85 ? 'high' : score > 0.7 ? 'medium' : 'low';

// Use 4-space indentation
function processItem(item) {
    if (item.completed) {
        return null;
    }
    return item;
}

// Add semicolons
const result = calculateTotal();
```

### CSS

```css
/* Use CSS variables for colors and spacing */
.element {
    color: var(--primary);
    padding: var(--spacing-md);
}

/* Mobile-first approach */
.container {
    width: 100%;
}

@media (min-width: 768px) {
    .container {
        max-width: 800px;
    }
}

/* Use meaningful class names */
.grocery-item {
    /* not .gi */
}

/* Group related properties */
.button {
    /* Layout */
    display: flex;
    align-items: center;
    
    /* Spacing */
    padding: 12px 24px;
    margin: 8px 0;
    
    /* Appearance */
    background: var(--primary);
    border-radius: var(--radius-md);
    
    /* Typography */
    font-size: 16px;
    font-weight: 600;
    
    /* Interaction */
    cursor: pointer;
    transition: all 0.3s;
}
```

### HTML

```html
<!-- Use semantic HTML -->
<section class="upload-section">
    <button class="btn btn-primary">Upload</button>
</section>

<!-- Include accessibility attributes -->
<button aria-label="Settings" class="icon-btn">
    <svg>...</svg>
</button>

<!-- Use meaningful IDs -->
<div id="grocery-categories"></div> <!-- not #gc -->
```

## Adding New Features

### 1. New Grocery Category

Edit `app.js`:

```javascript
const GROCERY_CATEGORIES = {
    'Your New Category': ['keyword1', 'keyword2', 'keyword3'],
    // ... existing categories
};
```

### 2. New Setting

1. Add to HTML (`index.html`):
```html
<div class="setting-group">
    <label>
        <input type="checkbox" id="your-setting">
        Your Setting Description
    </label>
</div>
```

2. Add to AppState (`app.js`):
```javascript
const AppState = {
    settings: {
        yourSetting: false,
        // ... existing settings
    }
};
```

3. Load/Save setting:
```javascript
loadSettings() {
    document.getElementById('your-setting').checked = AppState.settings.yourSetting;
}

saveSettings() {
    AppState.settings.yourSetting = document.getElementById('your-setting').checked;
}
```

### 3. New UI Feature

1. Add HTML structure
2. Add CSS styles
3. Add JavaScript functionality
4. Update documentation
5. Test thoroughly

## Testing Your Changes

Before submitting, please test:

- [ ] Works on Chrome (desktop & mobile)
- [ ] Works on Safari (desktop & mobile)
- [ ] Works on Firefox
- [ ] No console errors
- [ ] Responsive on all screen sizes
- [ ] Works offline (cached content)
- [ ] localStorage persistence works
- [ ] All existing features still work

Use `TESTING.md` for comprehensive test checklist.

## Documentation Updates

If you add/change features:

1. Update `README.md` if needed
2. Update relevant documentation files
3. Add examples if applicable
4. Update version number (if major change)

## Commit Message Guidelines

Use descriptive commit messages:

```bash
# Good
git commit -m "Add: Dark mode toggle in settings"
git commit -m "Fix: Confidence indicator not showing on mobile"
git commit -m "Update: Improve OCR prompt for better accuracy"
git commit -m "Docs: Add troubleshooting section to README"

# Bad
git commit -m "fix"
git commit -m "updates"
git commit -m "wip"
```

### Commit Prefixes

- `Add:` New feature
- `Fix:` Bug fix
- `Update:` Improvement to existing feature
- `Remove:` Removal of feature/code
- `Docs:` Documentation only
- `Style:` Code style/formatting
- `Refactor:` Code restructuring
- `Test:` Adding tests
- `Perf:` Performance improvement

## Pull Request Guidelines

### PR Title Format

```
[Type] Brief description

Examples:
[Feature] Add dark mode support
[Fix] Resolve confidence indicator bug
[Docs] Update setup instructions
[Refactor] Improve categorization logic
```

### PR Description Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Performance improvement
- [ ] Code refactoring

## Testing
- [ ] Tested on Chrome
- [ ] Tested on Safari
- [ ] Tested on mobile
- [ ] No console errors
- [ ] All tests pass

## Screenshots (if applicable)
[Add screenshots here]

## Related Issues
Closes #123
```

## Feature Requests

When suggesting features:

1. **Check existing issues** first
2. **Describe the problem** you're trying to solve
3. **Propose a solution** (optional)
4. **Consider alternatives** you've thought of
5. **Provide examples** or mockups if applicable

Template:

```markdown
**Problem:**
As a user, I want to... because...

**Proposed Solution:**
Add a feature that...

**Alternatives Considered:**
- Option A: ...
- Option B: ...

**Additional Context:**
[Screenshots, examples, etc.]
```

## Bug Reports

When reporting bugs:

1. **Search existing issues** first
2. **Provide reproduction steps**
3. **Include environment details**
4. **Add screenshots** if helpful

Template:

```markdown
**Bug Description:**
Clear description of the bug

**Steps to Reproduce:**
1. Go to...
2. Click on...
3. See error...

**Expected Behavior:**
What should happen

**Actual Behavior:**
What actually happens

**Environment:**
- Browser: Chrome 120
- OS: Windows 11
- Device: Desktop
- Screen size: 1920x1080

**Screenshots:**
[If applicable]

**Console Errors:**
[If any]
```

## Priority Improvements

These areas would benefit most from contributions:

### High Priority
- 🧪 Add automated tests
- 🔒 Improve security (API key handling)
- ♿ Enhance accessibility
- 📱 iOS PWA improvements
- 🌐 Internationalization (i18n)

### Medium Priority
- 🎨 Dark mode theme
- ✏️ Edit items inline
- 📋 Multiple lists support
- 📊 Usage analytics
- 🔄 Export/import lists

### Nice to Have
- 🗣️ Voice input
- 📷 Barcode scanning
- 💰 Price tracking
- 📍 Store-specific layouts
- 🤝 List sharing

## Code Review Process

All submissions require review:

1. **Automated checks** (if set up)
2. **Manual review** by maintainer
3. **Testing** by reviewer
4. **Discussion** if needed
5. **Merge** when approved

## Questions?

- Check `README.md` first
- Search existing issues
- Create a new issue with "Question:" prefix

## Code of Conduct

### Our Standards

- Be respectful and inclusive
- Welcome newcomers
- Accept constructive criticism
- Focus on what's best for the community
- Show empathy

### Unacceptable Behavior

- Harassment or discrimination
- Trolling or insulting comments
- Personal or political attacks
- Publishing private information
- Other unprofessional conduct

## Recognition

Contributors will be:
- Credited in release notes
- Listed in CONTRIBUTORS.md (if created)
- Mentioned in project documentation

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to Smart Grocery List Scanner! 🎉

Your contributions help make grocery shopping easier for everyone.
