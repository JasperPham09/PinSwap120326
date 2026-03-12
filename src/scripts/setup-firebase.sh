#!/bin/bash

echo "🔥 Setting up Firebase for React Native..."

# 1. Uninstall existing packages
echo "📦 Removing existing Firebase packages..."
npm uninstall firebase @react-native-firebase/app @react-native-firebase/auth @react-native-firebase/firestore

# 2. Install React Native Firebase
echo "📦 Installing React Native Firebase..."
npm install @react-native-firebase/app @react-native-firebase/auth @react-native-firebase/firestore

# 3. Install pods for iOS
if [ -d "ios" ]; then
  echo "🍎 Installing iOS pods..."
  cd ios
  pod install
  cd ..
fi

echo "✅ Firebase packages installed!"
echo ""
echo "📋 Next steps:"
echo "1. Add google-services.json to android/app/"
echo "2. Add GoogleService-Info.plist to ios/"
echo "3. Update android/app/build.gradle"
echo "4. Rebuild the app"
