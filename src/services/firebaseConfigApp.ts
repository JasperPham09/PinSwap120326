// File: src/services/firebaseConfigApp.ts
// PHIÊN BẢN HOÀN CHỈNH

// Export thẳng đối tượng config với key của bạn
// export const firebaseConfig = {
//   apiKey: "AIzaSyBuQgq-KUy2WH0_MQVFr1dYNyt9ErkxKr0",
//   authDomain: "pinswap-94f78.firebaseapp.com",
//   projectId: "pinswap-94f78",
//   storageBucket: "pinswap-94f78.appspot.com",
//   messagingSenderId: "950338116401",
//   appId: "1:950338116401:web:580b37e931459782036e10"
// };

// services/firebaseConfigApp.ts
import auth from "@react-native-firebase/auth"
import firestore from "@react-native-firebase/firestore"

// ✅ Các instance mặc định
export const db = firestore()
export const authInstance = auth()

// ✅ Hàm test kết nối
export const testFirebaseConnection = async () => {
  try {
    const snapshot = await db.collection("rewards").limit(1).get()
    console.log("✅ Firestore test OK", snapshot.size)
    return true
  } catch (err) {
    console.error("❌ Firestore test FAILED", err)
    return false
  }
}
export {
  // Export thẳng đối tượng config với key của bạn
  // export const firebaseConfig = {
  //   apiKey: "AIzaSyBuQgq-KUy2WH0_MQVFr1dYNyt9ErkxKr0",
  //   authDomain: "pinswap-94f78.firebaseapp.com",
  //   projectId: "pinswap-94f78",
  //   storageBucket: "pinswap-94f78.appspot.com",
  //   messagingSenderId: "950338116401",
  //   appId: "1:950338116401:web:580b37e931459782036e10"
  // };
  // services/firebaseConfigApp.ts
  auth
}

