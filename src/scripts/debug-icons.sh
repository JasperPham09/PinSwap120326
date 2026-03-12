#!/bin/bash

echo "🔍 Debugging Tab Icons..."

echo "✅ Checking react-native-vector-icons setup:"
echo "1. Check if icons are linked properly"
echo "2. Check if fonts are loaded"
echo "3. Check console logs for icon rendering"
echo ""

echo "🧪 Debug steps:"
echo "1. Use SimpleTabNavigator first"
echo "2. Check IconTestScreen to see if icons render"
echo "3. Check console logs for tabBarIcon calls"
echo "4. Verify Ionicons import is working"
echo ""

echo "📱 Common issues:"
echo "- Icons not linked properly on Android"
echo "- Font files not loaded"
echo "- TypeScript type issues with icon names"
echo "- tabBarIcon function not being called"
echo ""

echo "🔧 Solutions:"
echo "1. npx react-native run-android (rebuild)"
echo "2. Check android/app/build.gradle for vector icons"
echo "3. Check if fonts are in android/app/src/main/assets/fonts/"
echo "4. Use 'as any' for icon names if TypeScript errors"
