#!/bin/bash

echo "🔐 Getting SHA-1 fingerprint for Google Maps..."

# For debug keystore
echo "📋 Debug SHA-1 fingerprint:"
if [ -f "$HOME/.android/debug.keystore" ]; then
  keytool -list -v -keystore ~/.android/debug.keystore -alias androiddebugkey -storepass android -keypass android | grep SHA1
else
  echo "Debug keystore not found at ~/.android/debug.keystore"
fi

echo ""
echo "📋 How to use this SHA-1:"
echo "1. Copy the SHA-1 fingerprint above"
echo "2. Go to Google Cloud Console"
echo "3. Go to Credentials > Edit your API key"
echo "4. Add Android apps restriction"
echo "5. Add your package name: com.pinswap"
echo "6. Add the SHA-1 fingerprint"
echo ""

echo "📦 Package name: com.pinswap"
echo "🔑 Use this for Google Cloud Console setup"
