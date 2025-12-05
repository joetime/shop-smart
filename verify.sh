#!/bin/bash

# Smart Grocery List Scanner - Verification Script
# This script verifies that all required files are present and valid

echo "🔍 Verifying Smart Grocery List Scanner..."
echo ""

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Counters
PASSED=0
FAILED=0

# Function to check if file exists
check_file() {
    if [ -f "$1" ]; then
        echo -e "${GREEN}✓${NC} $1 exists"
        ((PASSED++))
        return 0
    else
        echo -e "${RED}✗${NC} $1 missing"
        ((FAILED++))
        return 1
    fi
}

# Function to check file syntax
check_syntax() {
    if command -v node &> /dev/null; then
        if node -c "$1" 2>/dev/null; then
            echo -e "${GREEN}✓${NC} $1 syntax valid"
            ((PASSED++))
            return 0
        else
            echo -e "${RED}✗${NC} $1 has syntax errors"
            ((FAILED++))
            return 1
        fi
    else
        echo -e "${YELLOW}⚠${NC} Node.js not found, skipping syntax check for $1"
        return 0
    fi
}

echo "📁 Checking required files..."
echo ""

# Check HTML files
check_file "index.html"
check_file "generate-icons.html"

# Check CSS files
check_file "styles.css"

# Check JavaScript files
check_file "app.js"
check_file "service-worker.js"

# Check configuration files
check_file "manifest.json"
check_file ".gitignore"

# Check documentation files
check_file "README.md"
check_file "SETUP.md"
check_file "QUICKSTART.md"
check_file "TESTING.md"
check_file "DEPLOYMENT.md"
check_file "CONTRIBUTING.md"
check_file "PROJECT_SUMMARY.md"

# Check icon files
check_file "icon.svg"

echo ""
echo "🔬 Checking JavaScript syntax..."
echo ""

check_syntax "app.js"
check_syntax "service-worker.js"

echo ""
echo "🔍 Checking HTML for required IDs..."
echo ""

# Check for critical IDs
REQUIRED_IDS=(
    "auth-screen"
    "app-screen"
    "upload-btn"
    "image-input"
    "grocery-categories"
    "settings-modal"
    "toast-container"
)

for id in "${REQUIRED_IDS[@]}"; do
    if grep -q "id=\"$id\"" index.html; then
        echo -e "${GREEN}✓${NC} Found id=\"$id\""
        ((PASSED++))
    else
        echo -e "${RED}✗${NC} Missing id=\"$id\""
        ((FAILED++))
    fi
done

echo ""
echo "📊 Checking file sizes..."
echo ""

# Check that main files are not empty
check_size() {
    if [ -f "$1" ]; then
        SIZE=$(wc -c < "$1")
        if [ $SIZE -gt 100 ]; then
            echo -e "${GREEN}✓${NC} $1 ($SIZE bytes)"
            ((PASSED++))
        else
            echo -e "${YELLOW}⚠${NC} $1 seems too small ($SIZE bytes)"
        fi
    fi
}

check_size "index.html"
check_size "styles.css"
check_size "app.js"
check_size "README.md"

echo ""
echo "📝 Summary"
echo "=========="
echo -e "${GREEN}Passed: $PASSED${NC}"
if [ $FAILED -gt 0 ]; then
    echo -e "${RED}Failed: $FAILED${NC}"
fi

echo ""
if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}✅ All checks passed! Project is ready.${NC}"
    echo ""
    echo "🚀 Next steps:"
    echo "   1. Read QUICKSTART.md for 30-second setup"
    echo "   2. Get your OpenAI API key"
    echo "   3. Start a local server: python -m http.server 8000"
    echo "   4. Open http://localhost:8000"
    exit 0
else
    echo -e "${RED}❌ Some checks failed. Please review the errors above.${NC}"
    exit 1
fi
