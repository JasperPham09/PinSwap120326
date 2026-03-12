#!/bin/bash

echo "🗺️ Installing React Native Maps..."

# Install react-native-maps
npm install react-native-maps

# For iOS, install pods
if [ -d "ios" ]; then
  echo "🍎 Installing iOS pods..."
  cd ios
  pod install
  cd ..
fi

echo "✅ React Native Maps installed!"
echo ""
echo "📋 Next steps for Android:"
echo "1. Add Google Maps API key to android/app/src/main/AndroidManifest.xml"
echo "2. Enable Maps SDK in Google Cloud Console"
echo ""
echo "📋 Next steps for iOS:"
echo "1. Add Google Maps API key to ios/AppDelegate.m"
echo "2. Enable Maps SDK in Google Cloud Console"
