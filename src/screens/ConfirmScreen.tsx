// screens/ConfirmScreen.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useNavigation, useRoute, } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { db } from "../services/firebaseConfigApp";
import auth from "@react-native-firebase/auth";
import { addDoc, collection, serverTimestamp } from "@react-native-firebase/firestore";
import type { StackNavigationProp } from '@react-navigation/stack';
import type { ProfileStackParamList } from '../@types/types';
import { addHistory } from '../services/historyService';

export default function ConfirmScreen() {
  const navigation = useNavigation<StackNavigationProp<ProfileStackParamList>>();
  const route = useRoute();

  const {
    fullName,
    contactInfo,
    pinCount,
    pinType,
    address,
    timeSlot,
    // image, // Nếu cần dùng ảnh
  } = route.params as {
    fullName: string;
    contactInfo: string;
    pinCount: string;
    pinType: string;
    address: string;
    timeSlot: string;
    image?: string;
  };

  const handleConfirm = async () => {
    try {
      const userId = auth().currentUser?.uid;
      if (!userId) throw new Error("User not logged in");

      await addDoc(collection(db, 'requests'), {
        userId: auth().currentUser?.uid,
        fullName,
        contactInfo,
        pinCount,
        pinType,
        address,
        timeSlot,
        createdAt: serverTimestamp(),
      });

      await addHistory({
        type: 'request',
        title: 'Yêu cầu thu gom pin',
        description: 'Bạn đã gửi một yêu cầu thu gom pin.',
      });

      Alert.alert('Thành công', 'Yêu cầu của bạn đã được gửi.');
      navigation.goBack();
      navigation.goBack();
    } catch (error) {
      console.error('Lỗi khi lưu yêu cầu:', error);
      Alert.alert('Lỗi', 'Không thể lưu yêu cầu. Vui lòng thử lại!');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Xác nhận Yêu cầu</Text>

      <View style={styles.infoBox}>
        <Text style={styles.label}>
          Họ tên: <Text style={styles.value}>{fullName}</Text>
        </Text>
        <Text style={styles.label}>
          Thông tin liên hệ: <Text style={styles.value}>{contactInfo}</Text>
        </Text>
        <Text style={styles.label}>
          Số lượng pin: <Text style={styles.value}>{pinCount}</Text>
        </Text>
        <Text style={styles.label}>
          Loại pin: <Text style={styles.value}>{pinType}</Text>
        </Text>
        <Text style={styles.label}>
          Địa chỉ: <Text style={styles.value}>{address}</Text>
        </Text>
        <Text style={styles.label}>
          Khung giờ: <Text style={styles.value}>{timeSlot}</Text>
        </Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleConfirm}>
        <Icon name="check-circle" size={20} color="#FFF" />
        <Text style={styles.buttonText}>Xác nhận</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#E8F5E9',
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#2E7D32',
  },
  infoBox: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    padding: 16,
    width: '100%',
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    color: '#333',
  },
  value: {
    fontWeight: '600',
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 16,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFF',
    marginLeft: 8,
    fontWeight: 'bold',
  },
});
