import auth from "@react-native-firebase/auth";
import firestore from "@react-native-firebase/firestore";
import firebase from "@react-native-firebase/app"; 

// ✅ Khởi tạo instance
export const db = firestore();
export const authInstance = auth();

/**
 * ✅ Hàm test kết nối mới: 
 * Không gọi DB để tránh lỗi "Permission Denied" khi Logout.
 * Chỉ kiểm tra SDK đã sẵn sàng hay chưa.
 */
export const testFirebaseConnection = async (): Promise<boolean> => {
  try {
    // Nếu Firebase đã được init thành công trong App
    return firebase.apps.length > 0;
  } catch (err) {
    console.error("❌ Firebase SDK not ready:", err);
    return false;
  }
};

export { auth };