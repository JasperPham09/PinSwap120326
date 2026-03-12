#!/bin/bash

echo "🔧 Fixing React Native Vector Icons..."

# Check if vector icons is installed
if npm list react-native-vector-icons > /dev/null 2>&1; then
  echo "✅ react-native-vector-icons is installed"
else
  echo "❌ Installing react-native-vector-icons..."
  npm install react-native-vector-icons
  npm install --save-dev @types/react-native-vector-icons
fi

# For Android - check build.gradle
echo "📱 Checking Android setup..."
if [ -f "android/app/build.gradle" ]; then
  if grep -q "react-native-vector-icons" android/app/build.gradle; then
    echo "✅ Vector icons found in build.gradle"
  else
    echo "❌ Adding vector icons to build.gradle..."
    echo "apply from: \"../../node_modules/react-native-vector-icons/fonts.gradle\"" >> android/app/build.gradle
  fi
fi

# Check fonts directory
echo "📁 Checking fonts directory..."
if [ -d "android/app/src/main/assets/fonts" ]; then
  echo "✅ Fonts directory exists"
  ls -la android/app/src/main/assets/fonts/ | grep -i ionicons
else
  echo "❌ Creating fonts directory..."
  mkdir -p android/app/src/main/assets/fonts
fi

echo ""
echo "🚀 Next steps:"
echo "1. npx react-native run-android"
echo "2. Check if icons appear in tabs"
echo "3. If still not working, try manual font copy"
