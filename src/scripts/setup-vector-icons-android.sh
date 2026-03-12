#!/bin/bash

echo "🔧 Setting up Vector Icons for Android..."

# 1. Install vector icons if not installed
echo "📦 Installing react-native-vector-icons..."
npm install react-native-vector-icons
npm install --save-dev @types/react-native-vector-icons

# 2. Add to android/app/build.gradle
echo "📱 Adding to build.gradle..."
if [ -f "android/app/build.gradle" ]; then
  if ! grep -q "react-native-vector-icons/fonts.gradle" android/app/build.gradle; then
    echo 'apply from: "../../node_modules/react-native-vector-icons/fonts.gradle"' >> android/app/build.gradle
    echo "✅ Added fonts.gradle to build.gradle"
  else
    echo "✅ fonts.gradle already in build.gradle"
  fi
else
  echo "❌ android/app/build.gradle not found"
fi

# 3. Create fonts directory
echo "📁 Creating fonts directory..."
mkdir -p android/app/src/main/assets/fonts

# 4. Copy font files manually
echo "📝 Copying font files..."
if [ -d "node_modules/react-native-vector-icons/Fonts" ]; then
  cp node_modules/react-native-vector-icons/Fonts/*.ttf android/app/src/main/assets/fonts/
  echo "✅ Font files copied"
else
  echo "❌ Font files not found in node_modules"
fi

# 5. List copied fonts
echo "📋 Fonts in assets:"
ls -la android/app/src/main/assets/fonts/

echo ""
echo "🚀 Next steps:"
echo "1. npx react-native run-android"
echo "2. If still not working, try manual setup"
echo "3. Check VectorIconTestScreen to verify icons"
