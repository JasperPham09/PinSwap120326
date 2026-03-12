"use client"

import type React from "react"
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from "react-native"
import useAuth from "../contexts/AuthContext"
import { useAuthCheck, checkAuthStatus, signOutUser, handleAuthError } from "../hooks/useAuthCheck"
import { getCurrentUser, isUserLoggedIn, getUserEmail, logAuthState } from "../utils/authHelpers"

// ✅ Screen để test các auth functions
const AuthTestScreen: React.FC = () => {
  const { user, isAuthenticated, isLoading } = useAuth.useContext()
  const authCheck = useAuthCheck()

  const testAuthFunctions = async () => {
    console.log("🧪 Testing auth functions...")

    // Test helper functions
    const currentUser = getCurrentUser()
    const loggedIn = isUserLoggedIn()
    const email = getUserEmail()

    console.log("Auth test results:", {
      currentUser: currentUser ? "Present" : "Null",
      loggedIn,
      email,
    })

    // Log full auth state
    logAuthState()

    Alert.alert(
      "Auth Test",
      `
      Current User: ${currentUser ? "Present" : "Null"}
      Logged In: ${loggedIn}
      Email: ${email || "N/A"}
    `,
    )
  }

  const testCheckAuthStatus = async () => {
    try {
      const user = await checkAuthStatus()
      Alert.alert("Auth Status", user ? `Logged in as: ${user.email}` : "Not logged in")
    } catch (error) {
      const errorMessage = handleAuthError(error)
      Alert.alert("Error", errorMessage)
    }
  }

  const testSignOut = async () => {
    try {
      await signOutUser()
      Alert.alert("Success", "Signed out successfully")
    } catch (error) {
      const errorMessage = handleAuthError(error)
      Alert.alert("Error", errorMessage)
    }
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🔐 Auth Test Screen</Text>

      {/* Auth Context Status */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Auth Context Status:</Text>
        <Text style={styles.statusText}>Loading: {isLoading ? "Yes" : "No"}</Text>
        <Text style={styles.statusText}>Authenticated: {isAuthenticated ? "Yes" : "No"}</Text>
        <Text style={styles.statusText}>User Email: {user?.email || "N/A"}</Text>
        <Text style={styles.statusText}>User UID: {user?.uid || "N/A"}</Text>
      </View>

      {/* Auth Check Hook Status */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Auth Check Hook Status:</Text>
        <Text style={styles.statusText}>Loading: {authCheck.isLoading ? "Yes" : "No"}</Text>
        <Text style={styles.statusText}>Authenticated: {authCheck.isAuthenticated ? "Yes" : "No"}</Text>
        <Text style={styles.statusText}>User Email: {authCheck.user?.email || "N/A"}</Text>
        <Text style={styles.statusText}>Error: {authCheck.error || "None"}</Text>
      </View>

      {/* Test Buttons */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Test Functions:</Text>

        <TouchableOpacity style={styles.button} onPress={testAuthFunctions}>
          <Text style={styles.buttonText}>Test Auth Helpers</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={testCheckAuthStatus}>
          <Text style={styles.buttonText}>Check Auth Status</Text>
        </TouchableOpacity>

        {isAuthenticated && (
          <TouchableOpacity style={[styles.button, styles.dangerButton]} onPress={testSignOut}>
            <Text style={styles.buttonText}>Test Sign Out</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5E6",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#4C7744",
    textAlign: "center",
    marginBottom: 30,
  },
  section: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#4C7744",
    marginBottom: 10,
  },
  statusText: {
    fontSize: 14,
    color: "#333",
    marginBottom: 5,
    fontFamily: "monospace",
  },
  button: {
    backgroundColor: "#4C7744",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: "center",
  },
  dangerButton: {
    backgroundColor: "#dc3545",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
})

export default AuthTestScreen
