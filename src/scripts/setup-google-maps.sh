#!/bin/bash

echo "🗺️ Setting up Google Maps for React Native..."

# 1. Get Google Maps API Key
echo "📋 Steps to get Google Maps API Key:"
echo "1. Go to Google Cloud Console: https://console.cloud.google.com/"
echo "2. Create a new project or select existing project"
echo "3. Enable Maps SDK for Android"
echo "4. Go to Credentials > Create Credentials > API Key"
echo "5. Copy the API key"
echo ""

# 2. Update AndroidManifest.xml
echo "📝 Update AndroidManifest.xml:"
echo "Add this inside <application> tag:"
echo '<meta-data'
echo '  android:name="com.google.android.geo.API_KEY"'
echo '  android:value="YOUR_API_KEY_HERE"/>'
echo ""

# 3. Rebuild
echo "🔨 After adding API key:"
echo "1. npx react-native run-android"
echo "2. Test the map functionality"
echo ""

echo "⚠️  Important:"
echo "- Restrict your API key for security"
echo "- Enable billing in Google Cloud Console"
echo "- Add your app's SHA-1 fingerprint"
