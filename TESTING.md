# Testing Guide

## Manual Testing Checklist

### Initial Setup
- [ ] Open `index.html` in a browser
- [ ] Verify authentication screen appears
- [ ] Check that logo and branding display correctly

### Authentication (FR-9)
- [ ] **Sign Up Flow**
  - [ ] Click "Sign Up" tab
  - [ ] Enter email and password (min 6 characters)
  - [ ] Submit form
  - [ ] Verify account created toast appears
  - [ ] Verify auto-login to main app

- [ ] **Login Flow**
  - [ ] Logout from app
  - [ ] Return to login screen
  - [ ] Enter credentials
  - [ ] Verify successful login

- [ ] **Demo Mode**
  - [ ] Click "Try Demo Mode"
  - [ ] Verify immediate access to app

### Image Upload (FR-1)
- [ ] **Camera Capture** (mobile only)
  - [ ] Click "Scan Grocery List"
  - [ ] Camera interface opens
  - [ ] Take photo
  - [ ] Preview appears

- [ ] **File Upload**
  - [ ] Click "Scan Grocery List"
  - [ ] Select file from device
  - [ ] Preview appears with image

### Auto-Scan (FR-2)
- [ ] Settings → Auto-scan enabled (default)
- [ ] Upload image
- [ ] Verify scanning starts automatically without confirmation click

- [ ] Settings → Auto-scan disabled
- [ ] Upload image
- [ ] Preview appears with "Scan List" button
- [ ] Click to start scan manually

### OCR Processing (FR-3)
- [ ] Upload test image with handwritten list
- [ ] Verify loading spinner appears
- [ ] Wait 3-5 seconds
- [ ] Verify items extracted correctly
- [ ] Test with various handwriting styles

**Test Cases:**
1. Clear handwriting → Should recognize all items
2. Messy handwriting → Should attempt recognition with lower confidence
3. Mixed print/cursive → Should handle both styles
4. Different languages → May have varying success

### Categorization (FR-4)
Test that items are correctly categorized:

- [ ] "milk" → Dairy
- [ ] "apples" → Produce  
- [ ] "chicken" → Meat & Seafood
- [ ] "bread" → Bakery
- [ ] "pasta" → Pasta & Grains
- [ ] "chips" → Snacks
- [ ] "shampoo" → Health & Beauty
- [ ] Unknown item → Other

### Confidence Indicators (FR-5)
- [ ] Settings → Show confidence enabled
- [ ] Upload image with varying text clarity
- [ ] Verify confidence dots appear:
  - Green dot (>85% confidence)
  - Yellow dot (70-85% confidence)
  - Red dot (<70% confidence)
- [ ] Settings → Disable confidence
- [ ] Verify dots no longer appear

### Interactive Checklist (FR-6)
- [ ] Tap unchecked item
- [ ] Verify checkmark appears
- [ ] Verify item gets strikethrough
- [ ] Verify item becomes semi-transparent
- [ ] Tap checked item again
- [ ] Verify it unchecks

### Persistence (FR-7)
- [ ] Create/scan a list
- [ ] Check off 2-3 items
- [ ] Refresh browser
- [ ] Verify list persists with same checked state
- [ ] Verify stats update correctly

### Reset/Clear (FR-8)
- [ ] **New Scan**
  - [ ] Click "New Scan" button
  - [ ] Verify returns to upload screen
  - [ ] Verify previous list still saved
  - [ ] Scan new list
  - [ ] Verify replaces old list

- [ ] **Clear List**
  - [ ] Click trash icon
  - [ ] Verify confirmation dialog
  - [ ] Cancel → List remains
  - [ ] Clear again and confirm
  - [ ] Verify list deleted
  - [ ] Verify returned to upload screen

### User Interface

#### Mobile Responsiveness
- [ ] Test on iPhone (Safari)
- [ ] Test on Android (Chrome)
- [ ] Verify touch targets are large enough
- [ ] Verify no horizontal scrolling
- [ ] Verify header stays fixed on scroll

#### Desktop Responsiveness
- [ ] Test on 1920px screen
- [ ] Test on 1366px screen
- [ ] Verify max-width containers center content
- [ ] Verify doesn't stretch too wide

#### Visual Design
- [ ] Verify color scheme consistent
- [ ] Verify buttons have hover states (desktop)
- [ ] Verify active/pressed states work (mobile)
- [ ] Verify loading animations smooth
- [ ] Verify toast notifications appear and disappear

#### Accessibility
- [ ] Tab through all interactive elements
- [ ] Verify focus indicators visible
- [ ] Test with keyboard only (no mouse)
- [ ] Verify aria-labels present on icon buttons

### Settings Modal
- [ ] Click settings icon
- [ ] Modal appears
- [ ] **API Key**
  - [ ] Enter fake key
  - [ ] Save and try to scan
  - [ ] Verify error message
  - [ ] Enter real key
  - [ ] Save successfully

- [ ] **Auto-scan Toggle**
  - [ ] Enable/disable
  - [ ] Verify saves
  - [ ] Test behavior changes

- [ ] **Confidence Toggle**
  - [ ] Enable/disable
  - [ ] Verify dots show/hide

- [ ] **Close Modal**
  - [ ] Click X button → closes
  - [ ] Click outside modal → closes

### Category Management
- [ ] Verify all 19 categories can appear
- [ ] Click category header
- [ ] Verify category collapses
- [ ] Click again to expand
- [ ] Verify toggle arrow rotates

### Statistics
- [ ] Verify "X items" count is correct
- [ ] Verify "X done" count is correct
- [ ] Check/uncheck items
- [ ] Verify stats update in real-time

### Offline Functionality
- [ ] Visit app while online
- [ ] Open DevTools → Application → Service Workers
- [ ] Verify service worker registered
- [ ] Disconnect from internet
- [ ] Refresh page
- [ ] Verify app loads (cached)
- [ ] Verify existing list still accessible
- [ ] Try to scan new image
- [ ] Verify appropriate error (needs internet for API)

### Multi-User Support
- [ ] Login as User A
- [ ] Create list
- [ ] Logout
- [ ] Login as User B
- [ ] Create different list
- [ ] Verify User B doesn't see User A's list
- [ ] Logout and login as User A
- [ ] Verify User A's list still intact

### Error Handling
- [ ] **Invalid API Key**
  - [ ] Enter wrong key
  - [ ] Try to scan
  - [ ] Verify user-friendly error message

- [ ] **No API Key**
  - [ ] Clear API key
  - [ ] Try to scan
  - [ ] Verify prompt to set key

- [ ] **Network Error**
  - [ ] Disconnect internet
  - [ ] Try to scan
  - [ ] Verify error message

- [ ] **Invalid Image**
  - [ ] Upload non-image file (if possible)
  - [ ] Verify handled gracefully

### Performance
- [ ] Scan image
- [ ] Measure time from upload to results
- [ ] Should be < 5 seconds for most images
- [ ] Verify no UI freezing during processing

### Security
- [ ] Verify API key stored in localStorage only
- [ ] Check localStorage in DevTools
- [ ] Verify no API key in network requests (except to OpenAI)
- [ ] Verify passwords stored securely

## Automated Testing (Future)

Consider implementing:
- Unit tests for categorization logic
- Integration tests for OCR flow
- E2E tests with Playwright/Cypress
- Visual regression tests

## Test Images

### Sample 1: Clear Handwriting
```
milk
eggs
bread
chicken
apples
carrots
```

### Sample 2: Mixed Items
```
banana
yogurt
ground beef
pasta sauce
chips
coffee
toilet paper
dog food
```

### Sample 3: Challenging
- Use cursive handwriting
- Overlap some words slightly
- Vary sizes

## Bug Reporting Template

When finding issues, document:

**Bug Description:**
[Clear description]

**Steps to Reproduce:**
1. 
2. 
3. 

**Expected Result:**
[What should happen]

**Actual Result:**
[What actually happened]

**Environment:**
- Browser: 
- OS: 
- Device: 
- Screen size: 

**Screenshots:**
[If applicable]

## Performance Metrics

Track these metrics:
- Time to scan (target: <5s)
- OCR accuracy (target: >90%)
- Categorization accuracy (target: >85%)
- Page load time (target: <2s)
- Time to interactive (target: <3s)

## Known Limitations

Document any known issues or limitations:
- Camera capture requires HTTPS in production
- OCR accuracy depends on image quality
- Categorization based on keywords (not perfect)
- API costs money (track usage)
- localStorage has ~5-10MB limit

---

**Happy Testing! 🧪**
