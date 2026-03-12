// ✅ File: src/services/firebase.web.ts
import { initializeApp, getApps, getApp } from "firebase/app"
import {
  getAuth,
  onAuthStateChanged,
  signOut,
  type User,
} from "firebase/auth"
import {
  getFirestore,
  collection,
  query,
  getDocs,
} from "firebase/firestore"

// ✅ Cấu hình Firebase Web
const firebaseConfig = {
  apiKey: "AIzaSyBuQgq-KUy2WH0_MQVFr1dYNyt9ErkxKr0",
  authDomain: "pinswap-94f78.firebaseapp.com",
  projectId: "pinswap-94f78",
  databaseURL: "https://pinswap-94f78-default-rtdb.asia-southeast1.firebasedatabase.app",
  storageBucket: "pinswap-94f78.appspot.com",
  messagingSenderId: "950338116401",
  appId: "1:950338116401:web:580b37e931459782036e10",
  measurementId: "G-FTLJR6MHCZ",
}

// ✅ Khởi tạo app nếu chưa có
let app
if (!getApps().length) {
  app = initializeApp(firebaseConfig)
  console.log("✅ Firebase Web initialized!")
} else {
  app = getApp()
  console.log("ℹ️ Firebase Web already initialized.")
}

// ✅ Firebase services (web version)
const firebaseAuth = getAuth(app)
const firebaseDb = getFirestore(app)

// ✅ Hàm kiểm tra kết nối Firebase
export const testFirebaseConnection = async () => {
  try {
    const currentUser: User | null = firebaseAuth.currentUser
    console.log("🔐 Auth status:", currentUser ? "✅ Logged in" : "❌ Not logged in")

    const testCol = collection(firebaseDb, "users")
    const testQuery = query(testCol)
    const snapshot = await getDocs(testQuery)

    console.log("🗄️ Firestore accessible:", snapshot.empty ? "Empty but OK" : "Data fetched")
    return true
  } catch (error) {
    console.error("❌ Firebase connection test failed:", error)
    return false
  }
}

// ✅ Export để dùng chung
export { firebaseAuth as auth, firebaseDb as db }
export { collection, query, getDocs, onAuthStateChanged, signOut }
