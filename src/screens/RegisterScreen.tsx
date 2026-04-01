"use client"

import React, { useState } from "react"
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, ActivityIndicator, Image, Dimensions, KeyboardAvoidingView, Platform, ScrollView, TouchableWithoutFeedback, Keyboard } from "react-native"
import auth from '@react-native-firebase/auth'; 
import firestore from '@react-native-firebase/firestore'
import { useNavigation } from "@react-navigation/native"
import type { NativeStackNavigationProp } from "@react-navigation/native-stack"
import type { RootStackParamList } from "../@types/types"
import Ionicons from "react-native-vector-icons/Ionicons";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

// Scale function
const scale = (size: number) => (SCREEN_WIDTH / 375) * size; // 375 là width thiết kế gốc
const verticalScale = (size: number) => (SCREEN_HEIGHT / 812) * size; // 812 là height thiết kế gốc

type RegisterScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, "Register">

const RegisterScreen: React.FC = () => {
  const navigation = useNavigation<RegisterScreenNavigationProp>()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleRegister = async () => {
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert("Lỗi", "Vui lòng điền đầy đủ thông tin!")
      return
    }

    if (password !== confirmPassword) {
      Alert.alert("Lỗi", "Mật khẩu xác nhận không khớp!")
      return
    }

    if (password.length < 6) {
      Alert.alert("Lỗi", "Mật khẩu phải có ít nhất 6 ký tự!")
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      Alert.alert("Lỗi", "Email không hợp lệ!")
      return
    }

    setLoading(true)
    try {
      // 1. Tạo account
      const userCredential = await auth().createUserWithEmailAndPassword(email, password)
      const user = userCredential.user

      // 2. Cập nhật Profile & Firestore song song
      await Promise.all([
        user.updateProfile({ displayName: name.trim() }),
        firestore().collection("users").doc(user.uid).set({
          uid: user.uid,
          name: name.trim(),
          email: email.toLowerCase(),
          title: "Người mới",
          points: 0,
          maxPoints: 0,
          followers: [],
          following: [],
          history: [],
          rank: 0,
          avatar: null,
          bio: "",
          createdAt: firestore.FieldValue.serverTimestamp(),
          updatedAt: firestore.FieldValue.serverTimestamp(),
        })
      ])

      // 3. Chỉ dùng 1 Alert duy nhất. Khi user nhấn OK, app sẽ tự vào trong.
      Alert.alert(
        "Thành công", 
        "Chào mừng bạn đến với PinSwap!", 
        [{ text: "Bắt đầu ngay" }]
      )

    } catch (error: any) {
      console.error("Register error:", error)
      let errorMessage = "Đăng ký thất bại!"

      switch (error.code) {
        case "auth/email-already-in-use":
          errorMessage = "Email đã được sử dụng!"
          break
        case "auth/invalid-email":
          errorMessage = "Email không hợp lệ!"
          break
        case "auth/weak-password":
          errorMessage = "Mật khẩu quá yếu! Vui lòng chọn mật khẩu mạnh hơn."
          break
        case "auth/network-request-failed":
          errorMessage = "Lỗi kết nối mạng!"
          break
        default:
          errorMessage = error.message || "Đăng ký thất bại!"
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
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} bounces={false}>
        <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          PIN<Text style={styles.highlight}>SWAP</Text>
        </Text>
        <Text style={styles.subtitle}>Vì Một Hành Tinh Xanh</Text>
      </View>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Họ và tên"
          value={name}
          onChangeText={setName}
          editable={!loading}
          placeholderTextColor="#999"
        />

        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={(text) => setEmail(text.trim())}
          keyboardType="email-address"
          autoCapitalize="none"
          editable={!loading}
          placeholderTextColor="#999"
        />

        <TextInput
          style={styles.input}
          placeholder="Mật khẩu (ít nhất 6 ký tự)"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          editable={!loading}
          placeholderTextColor="#999"
        />

        <TextInput
          style={styles.input}
          placeholder="Xác nhận mật khẩu"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          editable={!loading}
          placeholderTextColor="#999"
        />

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleRegister}
          disabled={loading}
        >
          {loading ? <ActivityIndicator color="#fff" size="small" /> : <Text style={styles.buttonText}>ĐĂNG KÝ</Text>}
        </TouchableOpacity>
      </View>

      {/* <Text style={styles.bottomText}>
        <Text style={styles.orText}>
          or
        </Text>
      </Text>

      <View style={styles.socialContainer}>
        <TouchableOpacity>
          <Ionicons name="logo-facebook" size={scale(35)} color="#3b5998" />
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={require("../assets/images/google-logo.png")} style={styles.googlelogo}/>
        </TouchableOpacity>
      </View> */}

      <Text style={styles.footerText}>
        Đã có tài khoản?{" "}
        <Text style={styles.linkText} onPress={() => !loading && navigation.navigate("Login")}>
          Đăng nhập ngay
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
    backgroundColor: "#F5F5DC",
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: verticalScale(40),
  },
  title: {
    fontSize: scale(32),
    fontWeight: "bold",
    color: "#2e7d32",
    marginBottom: verticalScale(5),
  },
  highlight: {
    color: "#FFD700",
  },
  subtitle: {
    fontSize: scale(16),
    color: "#2e7d32",
    fontWeight: "500",
  },
  form: {
    paddingHorizontal: scale(20),
    marginBottom: verticalScale(30),
  },
  input: {
    backgroundColor: "#fff",
    padding: verticalScale(15),
    borderRadius: scale(12),
    marginBottom: verticalScale(15),
    borderColor: "#2e7d32",
    borderWidth: 1,
    fontSize: scale(16),
  },
  button: {
    backgroundColor: "#2e7d32",
    padding: verticalScale(16),
    borderRadius: scale(12),
    alignItems: "center",
    marginTop: verticalScale(10),
    minHeight: verticalScale(52),
    justifyContent: "center",
  },
  buttonDisabled: {
    backgroundColor: "#8FA888",
  },
  buttonText: {
    color: "#fff",
    fontSize: scale(16),
    fontWeight: "bold",
  },
  footerText: {
    textAlign: "center",
    fontSize: scale(14),
    color: "#333",
    paddingHorizontal: scale(20),
    marginTop: verticalScale(15),
  },
  linkText: {
    fontWeight: "bold",
    color: "#3D6D4A",
    textDecorationLine: "underline",
  },
  googlelogo: {
    width: scale(38),
    height: scale(38),
    borderRadius: scale(45),
    borderWidth: 3,
    borderColor: "#fff",
  },
  bottomText: {
    textAlign: "center",
    fontSize: scale(14),
  },
  socialContainer: {
    marginTop: verticalScale(12),
    flexDirection: "row",
    justifyContent: "center",
    gap: scale(18),
    paddingHorizontal: scale(59),
  },
  orText: {
    fontWeight: "bold",
    fontSize: scale(15),
  },
})

export default RegisterScreen
