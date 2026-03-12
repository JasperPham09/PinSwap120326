// File: src/navigation/AuthNavigator.tsx
"use client"

import React from "react" // Sửa: bỏ 'type'
import { View, Text, ActivityIndicator, StyleSheet } from "react-native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"

import Auth from "../contexts/AuthContext" 
import LoginScreen from "../screens/LoginScreen"
import RegisterScreen from "../screens/RegisterScreen"
import PostScreen from "../screens/PostScreen"
import SearchScreen from "../screens/SearchScreen"
import SimpleTabNavigator from "./SimpleTabNavigator"

// ... (Các type giữ nguyên) ...
export type AuthStackParamList = { Login: undefined; Register: undefined; }
export type AppStackParamList = { MainTabs: undefined; PostScreen: undefined; VectorIconTest: undefined; }
const AuthStack = createNativeStackNavigator<AuthStackParamList>()
const AppStack = createNativeStackNavigator<AppStackParamList>()

// 👇 SỬA CÁCH ĐỊNH NGHĨA COMPONENT (BỎ React.FC) 👇
const AuthStackNavigator = () => {
  return (
    <AuthStack.Navigator
      initialRouteName="Login"
      screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name="Login" component={LoginScreen} />
      <AuthStack.Screen name="Register" component={RegisterScreen} />
    </AuthStack.Navigator>
  )
}

// 👇 SỬA CÁCH ĐỊNH NGHĨA COMPONENT 👇
const AppStackNavigator = () => {
  return (
    <AppStack.Navigator
      initialRouteName="MainTabs"
      screenOptions={{
        headerStyle: { backgroundColor: "#4C7744" },
        headerTintColor: "#FFFFFF",
        headerTitleStyle: { fontWeight: "bold" },
      }}
    >
      <AppStack.Screen
        name="MainTabs"
        component={SimpleTabNavigator}
        options={{ headerShown: false }}
      />
      <AppStack.Screen
        name="PostScreen"
        component={PostScreen}
        options={{ title: "Tạo bài viết", presentation: "modal" }}
      />
    </AppStack.Navigator>
  )
}

// 👇 SỬA CÁCH ĐỊNH NGHĨA COMPONENT 👇
const LoadingScreen = () => {
  return (
    <View style={styles.loadingContainer}>
      {/* ... nội dung loading screen ... */}
    </View>
  )
}

// 👇 SỬA CÁCH ĐỊNH NGHĨA COMPONENT 👇
const AuthNavigator = () => {
  const { isAuthenticated, isLoading, user } = Auth.useContext()

  if (isLoading) {
    return <LoadingScreen />
  }
  
  console.log("🔐 Auth Navigator - Status:", {
    isAuthenticated,
    userEmail: user?.email,
    userUID: user?.uid,
  })

  return isAuthenticated ? <AppStackNavigator /> : <AuthStackNavigator />
}

const styles = StyleSheet.create({
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#F5F5E6", padding: 20 },
  logoContainer: { alignItems: "center", marginBottom: 50 },
  logoText: { fontSize: 48, fontWeight: "bold", marginBottom: 10 },
  logoSubtext: { fontSize: 16, color: "#666", fontStyle: "italic" },
  spinner: { marginBottom: 20 },
  loadingText: { fontSize: 18, fontWeight: "600", color: "#4C7744", textAlign: "center", marginBottom: 8 },
  loadingSubtext: { fontSize: 14, color: "#666", textAlign: "center" },
})

export default AuthNavigator