#!/bin/bash

echo "Installing React Native Firebase..."

# Uninstall any existing Firebase packages
npm uninstall firebase @react-native-firebase/app @react-native-firebase/auth @react-native-firebase/firestore

# Install React Native Firebase packages
npm install @react-native-firebase/app @react-native-firebase/auth @react-native-firebase/firestore

# For iOS, install pods
if [ -d "ios" ]; then
  echo "Installing iOS pods..."
  cd ios
  pod install
  cd ..
fi

echo "Firebase installation complete!"
echo "Don't forget to add your config files:"
echo "- Android: android/app/google-services.json"
echo "- iOS: ios/GoogleService-Info.plist"
