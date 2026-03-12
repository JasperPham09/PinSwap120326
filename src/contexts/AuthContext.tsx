// File: src/contexts/AuthContext.tsx
// PHIÊN BẢN HOÀN CHỈNH CUỐI CÙNG

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import firebase from "@react-native-firebase/app";
import auth, { FirebaseAuthTypes } from "@react-native-firebase/auth";

interface AuthContextType {
  user: FirebaseAuthTypes.User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  isFirebaseReady: boolean;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<FirebaseAuthTypes.User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFirebaseReady, setIsFirebaseReady] = useState(false);

useEffect(() => {
  const unsubscribe = auth().onAuthStateChanged((authUser) => {
    console.log("👤 Auth state changed. Current user:", authUser?.email || "Chưa đăng nhập")
    setUser(authUser)
    setIsLoading(false)
    setIsFirebaseReady(true) // ✅ BẮT BUỘC để RootNavigator biết Firebase đã sẵn sàng
  })

  return () => {
    console.log("🧹 Hủy listener auth khi component bị huỷ")
    unsubscribe()
  }
}, [])


  const signOut = async () => {
    try {
      await auth().signOut();
    } catch (error) {
      console.error("Sign out error:", error);
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    isFirebaseReady,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// 👇👇👇 SỬA LỖI Ở ĐÂY - HOÀN THIỆN HÀM useAuth 👇👇👇
const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context; // <-- BẮT BUỘC PHẢI RETURN CONTEXT
};

// Vẫn dùng cách export này để khớp với App.tsx
const Auth = {
  Provider: AuthProvider,
  useContext: useAuth,
};

export default Auth;

