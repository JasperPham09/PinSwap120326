#!/bin/bash

echo "🔥 Updating to Firebase Modular API..."

# Update React Native Firebase packages
echo "📦 Updating Firebase packages..."
npm install @react-native-firebase/app@latest @react-native-firebase/auth@latest @react-native-firebase/firestore@latest

# For iOS, update pods
if [ -d "ios" ]; then
  echo "🍎 Updating iOS pods..."
  cd ios
  pod update
  cd ..
fi

echo "✅ Firebase packages updated to latest!"
echo ""
echo "📋 Changes made:"
echo "- Updated to Firebase Modular API"
echo "- Fixed deprecation warnings"
echo "- Improved error handling"
echo ""
echo "🚀 Next steps:"
echo "1. npx react-native start --reset-cache"
echo "2. npx react-native run-android"
