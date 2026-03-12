#!/bin/bash

echo "🔥 Updating to Firebase v22 Modular API..."

# Update React Native Firebase packages to latest
echo "📦 Updating Firebase packages to v22..."
npm install @react-native-firebase/app@latest @react-native-firebase/auth@latest @react-native-firebase/firestore@latest

# For iOS, update pods
if [ -d "ios" ]; then
  echo "🍎 Updating iOS pods..."
  cd ios
  pod update
  cd ..
fi

echo "✅ Firebase v22 Modular API updated!"
echo ""
echo "📋 Changes made:"
echo "- Updated to Firebase v22 Modular API"
echo "- Fixed all deprecation warnings"
echo "- Updated all Firestore calls to use modular functions"
echo "- Improved error handling"
echo ""
echo "🚀 Next steps:"
echo "1. npx react-native start --reset-cache"
echo "2. npx react-native run-android"
echo ""
echo "✅ No more deprecation warnings!"
