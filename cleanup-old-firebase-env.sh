#!/bin/bash

# Cleanup Script: Remove Old Firebase Environment Variables
# This script helps identify and remove old classroom-dashboard-3a8c9 environment variables

echo "╔══════════════════════════════════════════════════════════════════════════════╗"
echo "║          Cleanup Old Firebase Environment Variables Script                  ║"
echo "╚══════════════════════════════════════════════════════════════════════════════╝"
echo ""

# Check current environment
echo "1. Checking current shell environment..."
OLD_VARS=$(env | grep EXPO_PUBLIC_FIREBASE | grep -v student-catalogue || true)

if [ -z "$OLD_VARS" ]; then
    echo "   ✅ No old Firebase environment variables found in current shell"
else
    echo "   ⚠️  Found old Firebase environment variables:"
    echo "$OLD_VARS" | sed 's/^/      /'
    echo ""
    echo "   These are currently active and will override your .env file!"
fi

echo ""
echo "2. Checking shell profile files for old exports..."
echo ""

PROFILE_FILES=(
    "$HOME/.zshrc"
    "$HOME/.bash_profile"
    "$HOME/.bashrc"
    "$HOME/.profile"
    "$HOME/.zprofile"
)

FOUND_IN_FILES=()

for file in "${PROFILE_FILES[@]}"; do
    if [ -f "$file" ]; then
        if grep -q "classroom-dashboard-3a8c9\|AIzaSyD0tOboyzsoH4V49IPZ\|103280595527" "$file" 2>/dev/null; then
            echo "   ⚠️  Found old Firebase config in: $file"
            FOUND_IN_FILES+=("$file")
            echo "      Lines to remove:"
            grep -n "classroom-dashboard-3a8c9\|AIzaSyD0tOboyzsoH4V49IPZ\|103280595527" "$file" | sed 's/^/         /'
            echo ""
        fi
    fi
done

if [ ${#FOUND_IN_FILES[@]} -eq 0 ]; then
    echo "   ✅ No old Firebase config found in shell profile files"
else
    echo ""
    echo "3. RECOMMENDED ACTIONS:"
    echo ""
    echo "   To permanently remove old Firebase environment variables, you need to:"
    echo ""
    for file in "${FOUND_IN_FILES[@]}"; do
        echo "   a) Edit $file"
        echo "      Command: nano $file"
        echo ""
        echo "   b) Remove or comment out lines containing:"
        echo "      - classroom-dashboard-3a8c9"
        echo "      - AIzaSyD0tOboyzsoH4V49IPZ"
        echo "      - 103280595527"
        echo ""
        echo "   c) Save the file and reload your shell:"
        echo "      Command: source $file"
        echo ""
    done

    echo "4. After editing, verify the cleanup:"
    echo "   Command: env | grep EXPO_PUBLIC_FIREBASE"
    echo "   Expected: Should show student-catalogue values or nothing"
fi

echo ""
echo "5. Current .env file status:"
if grep -q "student-catalogue" .env 2>/dev/null; then
    echo "   ✅ .env file correctly configured for student-catalogue"
else
    echo "   ⚠️  .env file may need attention"
fi

echo ""
echo "═══════════════════════════════════════════════════════════════════════════════"
echo ""
echo "SUMMARY:"
if [ -z "$OLD_VARS" ] && [ ${#FOUND_IN_FILES[@]} -eq 0 ]; then
    echo "✅ Your environment is clean! No action needed."
else
    echo "⚠️  Action required: Remove old Firebase exports from shell profile files"
    echo "   Then restart your terminal or run: source ~/.zshrc (or appropriate file)"
fi
echo ""
echo "═══════════════════════════════════════════════════════════════════════════════"
