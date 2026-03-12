#!/bin/bash

echo "🧹 Clearing React Native cache..."

# Stop Metro bundler
echo "Stopping Metro bundler..."
pkill -f "react-native start" || true

# Clear Metro cache
echo "Clearing Metro cache..."
npx react-native start --reset-cache &

# Wait a moment
sleep 2

# Kill the background process
pkill -f "react-native start" || true

# Clear npm cache
echo "Clearing npm cache..."
npm cache clean --force

# Clear watchman cache
echo "Clearing Watchman cache..."
watchman watch-del-all || true

# Clear React Native cache
echo "Clearing React Native cache..."
rm -rf /tmp/react-* || true
rm -rf /tmp/metro-* || true

echo "✅ Cache cleared!"
echo ""
echo "📋 Next steps:"
echo "1. npx react-native start --reset-cache"
echo "2. npx react-native run-android"
