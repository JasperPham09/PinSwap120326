"use client"

import { useState, useEffect } from "react"
import auth from "@react-native-firebase/auth"
import type { FirebaseAuthTypes } from "@react-native-firebase/auth"

interface AuthState {
  user: FirebaseAuthTypes.User | null
  isLoading: boolean
  isAuthenticated: boolean
  error: string | null
}

// ✅ Custom hook để kiểm tra trạng thái đăng nhập
export const useAuthCheck = (): AuthState => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAuthenticated: false,
    error: null,
  })

  useEffect(() => {
    console.log("🔐 useAuthCheck: Setting up auth listener...")

    // ✅ Sửa lại: onAuthStateChanged chỉ nhận 1 callback function
    const unsubscribe = auth().onAuthStateChanged((user) => {
      console.log("🔐 useAuthCheck: Auth state changed:", user ? `${user.email}` : "No user")

      setAuthState({
        user,
        isLoading: false,
        isAuthenticated: !!user,
        error: null,
      })
    })

    return () => {
      console.log("🔐 useAuthCheck: Cleaning up...")
      unsubscribe()
    }
  }, [])

  return authState
}

// ✅ Helper function để kiểm tra nhanh trạng thái đăng nhập
export const checkAuthStatus = (): Promise<FirebaseAuthTypes.User | null> => {
  return new Promise((resolve) => {
    const unsubscribe = auth().onAuthStateChanged((user) => {
      unsubscribe() // Chỉ lắng nghe 1 lần
      resolve(user)
    })
  })
}

// ✅ Helper function để đăng xuất
export const signOutUser = async (): Promise<void> => {
  try {
    console.log("🔐 Signing out user...")
    await auth().signOut()
    console.log("✅ Sign out successful")
  } catch (error) {
    console.error("❌ Sign out error:", error)
    throw error
  }
}

// ✅ Helper function để handle auth errors
export const handleAuthError = (error: any): string => {
  console.error("🔐 Auth error:", error)

  if (error?.code) {
    switch (error.code) {
      case "auth/network-request-failed":
        return "Lỗi kết nối mạng"
      case "auth/too-many-requests":
        return "Quá nhiều yêu cầu, vui lòng thử lại sau"
      case "auth/user-disabled":
        return "Tài khoản đã bị vô hiệu hóa"
      default:
        return error.message || "Lỗi xác thực"
    }
  }

  return "Lỗi không xác định"
}
