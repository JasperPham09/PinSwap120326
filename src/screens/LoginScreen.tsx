"use client"

import React, { useState } from "react"
import { 
  View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, 
  ActivityIndicator, Image, Dimensions, Keyboard, 
  KeyboardAvoidingView, Platform, ScrollView, TouchableWithoutFeedback 
} from "react-native"
import auth from '@react-native-firebase/auth';
import { useNavigation } from "@react-navigation/native"
import type { NativeStackNavigationProp } from "@react-navigation/native-stack"
import type { RootStackParamList } from "../@types/types"
import FirebaseStatus from "../components/FirebaseStatus"
import Ionicons from "react-native-vector-icons/Ionicons";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window")
const scale = (size: number) => (SCREEN_WIDTH / 375) * size
const verticalScale = (size: number) => (SCREEN_HEIGHT / 812) * size

type LoginScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, "Login">

const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [firebaseReady, setFirebaseReady] = useState(false)
  const navigation = useNavigation<LoginScreenNavigationProp>()

  const handleForgotPassword = async () => {
    if (!email) {
      Alert.alert("Thông báo", "Vui lòng nhập Email bạn đã đăng ký để lấy lại mật khẩu!")
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      Alert.alert("Lỗi", "Định dạng email không hợp lệ!")
      return
    }

    try {
      setLoading(true)
      await auth().sendPasswordResetEmail(email)
      Alert.alert(
        "Thông báo", 
        `Một đường liên kết đặt lại mật khẩu đã được gửi đến. Vui lòng kiểm tra hộp thư.`
      )
    } catch (error: any) {
      let message = "Không thể gửi email đặt lại mật khẩu."
      if (error.code === 'auth/user-not-found') message = "Email này chưa được đăng ký trong hệ thống!"
      Alert.alert("Lỗi", message)
    } finally {
      setLoading(false)
    }
  }

  const handleLogin = async () => {
    if (!firebaseReady) {
      Alert.alert("Lỗi", "Firebase chưa sẵn sàng. Vui lòng kiểm tra cấu hình!")
      return
    }
    if (!email || !password) {
      Alert.alert("Lỗi", "Vui lòng nhập đầy đủ email và mật khẩu!")
      return
    }

    setLoading(true)
    try {
      await auth().signInWithEmailAndPassword(email, password);
      // Alert.alert("Thành công", "Đăng nhập thành công!") // Có thể bỏ qua vì App.tsx sẽ tự chuyển hướng
    } catch (error: any) {
      let errorMessage = "Đăng nhập thất bại!"
      if (error?.code) {
        switch (error.code) {
          case "auth/user-not-found": errorMessage = "Email không tồn tại!"; break
          case "auth/wrong-password": errorMessage = "Sai mật khẩu!"; break
          case "auth/invalid-credential": errorMessage = "Thông tin đăng nhập không hợp lệ!"; break
          default: errorMessage = error.message || "Đăng nhập thất bại!"
        }
      }
      Alert.alert("Lỗi", errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} bounces={false} style={{ backgroundColor: "#F5F5E6" }}>
          <View style={styles.container}>
            <View style={styles.header}>
              <Text style={styles.logoText}>
                <Text style={{ color: "#F6E952" }}>PIN</Text>
                <Text style={{ color: "white" }}>SWAP</Text>
              </Text>
              <Text style={styles.subtitle}>Vì Một Hành Tinh Xanh</Text>
              <FirebaseStatus onStatusChange={setFirebaseReady} />
            </View>

            <TextInput
              placeholder="Email"
              value={email}
              onChangeText={(text) => setEmail(text.trim())}
              keyboardType="email-address"
              autoCapitalize="none"
              style={[styles.input, !firebaseReady && styles.inputDisabled]}
              editable={!loading && firebaseReady}
              placeholderTextColor="#999"
            />

            <TextInput
              placeholder="Mật khẩu"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              style={[styles.input, !firebaseReady && styles.inputDisabled]}
              editable={!loading && firebaseReady}
              placeholderTextColor="#999"
            />

            {/* NÚT QUÊN MẬT KHẨU */}
            <TouchableOpacity 
              onPress={handleForgotPassword}
              style={styles.forgotPasswordContainer}
              disabled={loading || !firebaseReady}
            >
              <Text style={styles.forgotPasswordText}>Quên mật khẩu?</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.loginButton, (loading || !firebaseReady) && styles.loginButtonDisabled]}
              onPress={handleLogin}
              disabled={loading || !firebaseReady}
            >
              {loading ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <Text style={styles.loginButtonText}>{firebaseReady ? "ĐĂNG NHẬP" : "HỆ THỐNG CHƯA SẴN SÀNG"}</Text>
              )}
            </TouchableOpacity>

            {!firebaseReady && (
              <View style={styles.helpContainer}>
                <Text style={styles.helpTitle}>LỖI HỆ THỐNG</Text>
                <Text style={styles.helpText}>Hệ thống PinSwap hiện tại đang gặp trục trặc. Vui lòng đăng nhập lại sau!</Text>
              </View>
            )}

            {/* <Text style={styles.bottomText}>
              <Text style={{ fontWeight: 'bold', fontSize: scale(15) }}>or</Text>
            </Text>

            <View style={styles.socialContainer}>
              <TouchableOpacity disabled={loading || !firebaseReady}>
                <Ionicons name="logo-facebook" size={scale(35)} color="#3b5998" />
              </TouchableOpacity>
              <TouchableOpacity disabled={loading || !firebaseReady}>
                <Image source={require("../assets/images/google-logo.png")} style={styles.googlelogo}/>
              </TouchableOpacity>
            </View> */}

            <Text style={styles.bottomText}>
              Bạn chưa có tài khoản?{" "}
              <Text
                style={[styles.registerLink, !firebaseReady && styles.linkDisabled]}
                onPress={() => !loading && firebaseReady && navigation.navigate("Register")}
              >
                Vui lòng Đăng ký
              </Text>
            </Text>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: scale(24),
    paddingTop: verticalScale(24),
    paddingBottom: verticalScale(20),
  },
  header: {
    backgroundColor: "#2e7d32",
    borderBottomRightRadius: scale(50),
    borderBottomLeftRadius: scale(50),
    padding: scale(30),
    paddingBottom: verticalScale(40),
    alignItems: "center",
    marginBottom: verticalScale(30),
    elevation: 5,
  },
  logoText: { fontSize: scale(32), fontWeight: "bold" },
  subtitle: { marginTop: verticalScale(8), color: "#ffffff", fontSize: scale(14), fontWeight: "500" },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#2e7d32",
    borderRadius: scale(10),
    paddingVertical: verticalScale(14),
    paddingHorizontal: scale(20),
    marginTop: verticalScale(15),
    fontSize: scale(16),
  },
  inputDisabled: { backgroundColor: "#f5f5f5", borderColor: "#ccc" },
  forgotPasswordContainer: {
    alignSelf: 'flex-end',
    marginTop: verticalScale(10),
    paddingVertical: 5,
    marginRight: scale(18),
  },
  forgotPasswordText: {
    color: "#2e7d32",
    fontSize: scale(13),
    fontWeight: "600",
    textDecorationLine: 'underline'
  },
  loginButton: {
    backgroundColor: "#2e7d32",
    paddingVertical: verticalScale(14),
    borderRadius: scale(20),
    marginTop: verticalScale(15),
    alignItems: "center",
    minHeight: verticalScale(50),
    justifyContent: "center",
  },
  loginButtonDisabled: { backgroundColor: "#8FA888" },
  loginButtonText: { color: "#fff", fontWeight: "bold", fontSize: scale(16) },
  bottomText: { marginTop: verticalScale(18), textAlign: "center", fontSize: scale(14), color: "#333" },
  registerLink: { fontWeight: "bold", textDecorationLine: "underline", color: "#2e7d32" },
  linkDisabled: { color: "#999" },
  socialContainer: {
    marginTop: verticalScale(12),
    flexDirection: "row",
    justifyContent: "center",
    gap: scale(18),
  },
  googlelogo: {
    width: scale(38),
    height: scale(38),
    borderRadius: scale(45),
    borderWidth: scale(3),
    borderColor: "#fff",
  },
  helpContainer: { backgroundColor: "#FFF3CD", padding: scale(12), borderRadius: scale(10), marginTop: verticalScale(15), borderLeftWidth: scale(4), borderLeftColor: "#FF9800" },
  helpTitle: { fontSize: scale(14), fontWeight: "bold", color: "#856404" },
  helpText: { fontSize: scale(12), color: "#856404" },
})

export default LoginScreen