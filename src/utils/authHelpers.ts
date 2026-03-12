"use client"

import auth from "@react-native-firebase/auth"
import type { FirebaseAuthTypes } from "@react-native-firebase/auth"

// ✅ Utility functions cho authentication

export const getCurrentUser = (): FirebaseAuthTypes.User | null => {
  return auth().currentUser
}

export const isUserLoggedIn = (): boolean => {
  return !!auth().currentUser
}

export const getUserEmail = (): string | null => {
  return auth().currentUser?.email || null
}

export const getUserDisplayName = (): string | null => {
  return auth().currentUser?.displayName || null
}

export const getUserUID = (): string | null => {
  return auth().currentUser?.uid || null
}

// ✅ Wait for auth to be ready
export const waitForAuth = (): Promise<FirebaseAuthTypes.User | null> => {
  return new Promise((resolve) => {
    const unsubscribe = auth().onAuthStateChanged((user) => {
      unsubscribe()
      resolve(user)
    })
  })
}

// ✅ Check if user is authenticated with timeout
export const checkAuthWithTimeout = (timeoutMs = 5000): Promise<boolean> => {
  return new Promise((resolve) => {
    const timeout = setTimeout(() => {
      resolve(false)
    }, timeoutMs)

    const unsubscribe = auth().onAuthStateChanged((user) => {
      clearTimeout(timeout)
      unsubscribe()
      resolve(!!user)
    })
  })
}

// ✅ Auth state logger for debugging
export const logAuthState = () => {
  const user = getCurrentUser()
  console.log("🔐 Current auth state:", {
    isLoggedIn: isUserLoggedIn(),
    email: getUserEmail(),
    displayName: getUserDisplayName(),
    uid: getUserUID(),
    user: user ? "Present" : "Null",
  })
}
