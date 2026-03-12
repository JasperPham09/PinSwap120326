"use client"

import type React from "react"
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native"
import Ionicons from "react-native-vector-icons/Ionicons"
import useAuth from "../contexts/AuthContext"

interface AuthGuardProps {
  children: React.ReactNode
  fallback?: React.ReactNode
  showLoginPrompt?: boolean
}

// ✅ Component bảo vệ - chỉ hiển thị nội dung nếu đã đăng nhập
const AuthGuard: React.FC<AuthGuardProps> = ({ children, fallback, showLoginPrompt = true }) => {
  const { isAuthenticated, isLoading } = useAuth.useContext()

  // ✅ Hiển thị loading
  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#4C7744" />
        <Text style={styles.loadingText}>Đang kiểm tra đăng nhập...</Text>
      </View>
    )
  }

  // ✅ Hiển thị nội dung nếu đã đăng nhập
  if (isAuthenticated) {
    return <>{children}</>
  }

  // ✅ Hiển thị fallback hoặc login prompt
  if (fallback) {
    return <>{fallback}</>
  }

  if (showLoginPrompt) {
    return (
      <View style={styles.container}>
        <Ionicons name="lock-closed-outline" size={64} color="#ccc" />
        <Text style={styles.title}>Cần đăng nhập</Text>
        <Text style={styles.subtitle}>Vui lòng đăng nhập để sử dụng tính năng này</Text>
        <TouchableOpacity style={styles.loginButton}>
          <Text style={styles.loginButtonText}>Đăng nhập ngay</Text>
        </TouchableOpacity>
      </View>
    )
  }

  return null
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#F5F5E6",
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: "#666",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginTop: 20,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 30,
  },
  loginButton: {
    backgroundColor: "#4C7744",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  loginButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
})

export default AuthGuard
