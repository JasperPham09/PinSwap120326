import auth from '@react-native-firebase/auth';
import { useEffect, useState } from 'react';

// Các hàm đăng nhập, đăng ký, đăng xuất
export const login = async (email: string, password: string) => {
  return await auth().signInWithEmailAndPassword(email, password);
};

export const logout = async () => {
  return await auth().signOut();
};

export const register = async (email: string, password: string) => {
  return await auth().createUserWithEmailAndPassword(email, password);
};

// ✅ Hook useAuth để theo dõi trạng thái người dùng
export const useAuth = () => {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged(setUser);
    return unsubscribe;
  }, []);

  return { user };
};
