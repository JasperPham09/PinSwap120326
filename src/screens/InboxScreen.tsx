import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import firestore, { FirebaseFirestoreTypes } from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";

// CẬP NHẬT: Interface mới cho Notification, bao gồm id và isRead
interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: FirebaseFirestoreTypes.Timestamp | null;
}

const { width } = Dimensions.get("window");
const scale = width / 375;

// HÀM MỚI: Để định dạng thời gian cho thân thiện
const formatTimeAgo = (timestamp: FirebaseFirestoreTypes.Timestamp | null) => {
  if (!timestamp) return "";
  const now = new Date();
  const messageDate = timestamp.toDate();
  const diffSeconds = Math.floor((now.getTime() - messageDate.getTime()) / 1000);

  if (diffSeconds < 60) return "Vừa xong";
  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) return `${diffMinutes} phút trước`;
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours} giờ trước`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return `Hôm qua`;
  return messageDate.toLocaleDateString("vi-VN");
};

const InboxScreen = () => {
  const navigation = useNavigation();
  const currentUser = auth().currentUser;
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser?.uid) {
      setLoading(false);
      return;
    }

    const unsubscribe = firestore()
      .collection("notifications")
      .where("userId", "==", currentUser.uid)
      .orderBy("createdAt", "desc")
      .onSnapshot(
        (snapshot) => {
          const list: Notification[] = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...(doc.data() as Omit<Notification, "id">),
          }));
          setNotifications(list);
          if (loading) setLoading(false);
        },
        (err) => {
          console.error("Lỗi tải notifications:", err);
          setLoading(false);
        }
      );

    return () => unsubscribe();
  }, [currentUser?.uid, loading]);

  // HÀM MỚI: Xử lý khi người dùng nhấn vào thông báo
  const handleNotificationPress = async (item: Notification) => {
    // Nếu đã đọc rồi thì không làm gì cả
    if (item.isRead) return;

    try {
      // Cập nhật trạng thái isRead trên Firestore
      await firestore()
        .collection("notifications")
        .doc(item.id)
        .update({ isRead: true });
      console.log(`Notification ${item.id} marked as read.`);
    } catch (error) {
      console.error("Lỗi khi cập nhật trạng thái thông báo:", error);
    }
  };

  const renderItem = ({ item }: { item: Notification }) => (
    // CẬP NHẬT: Bọc trong TouchableOpacity để có thể nhấn vào
    <TouchableOpacity
      style={[styles.messageItem, !item.isRead && styles.unreadItem]} // Áp dụng style khác nếu chưa đọc
      onPress={() => handleNotificationPress(item)}
      activeOpacity={0.7}
    >
      <Image
        // CẬP NHẬT: Dùng avatar hệ thống mặc định
        source={require("../assets/images/app_icon.png")}
        style={styles.avatar}
      />
      <View style={{ flex: 1 }}>
        {/* CẬP NHẬT: Tên người gửi là "Hệ thống" */}
        <Text style={styles.sender}>Hệ thống</Text>
        <Text style={[styles.title, !item.isRead && { fontWeight: "bold" }]}>
          {item.title}
        </Text>
        <Text style={styles.message}>{item.message}</Text>
        {item.createdAt && (
          // CẬP NHẬT: Dùng hàm formatTimeAgo
          <Text style={styles.time}>{formatTimeAgo(item.createdAt)}</Text>
        )}
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#4CAF50" />
        <Text>Đang tải...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24 * scale} color="#2e7d32" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Hộp thư đến</Text>
        <View style={{ width: 24 * scale }} />
      </View>

      {/* Danh sách thông báo */}
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Hộp thư của bạn trống</Text>
          </View>
        }
        contentContainerStyle={{ paddingBottom: 20 * scale }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0F4F8", // Màu nền nhẹ nhàng hơn
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16 * scale,
    paddingTop: 16 * scale,
    paddingBottom: 10 * scale,
    backgroundColor: "#FFFFFF",
  },
  headerTitle: {
    fontSize: 20 * scale,
    fontWeight: "bold",
    color: "#2e7d32",
  },
  messageItem: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    padding: 12 * scale,
    marginHorizontal: 16 * scale,
    borderRadius: 10 * scale,
    marginTop: 12 * scale,
    alignItems: "flex-start",
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  // STYLE MỚI: Dành cho thông báo chưa đọc
  unreadItem: {
    backgroundColor: "#E8F5E9", // Màu nền xanh lá cây nhạt
    borderColor: "#A5D6A7",
  },
  avatar: {
    width: 46 * scale,
    height: 46 * scale,
    borderRadius: 23 * scale,
    marginRight: 12 * scale,
    marginTop: 4 * scale,
  },
  sender: {
    fontWeight: "bold",
    fontSize: 15 * scale,
    color: "#2e7d32",
  },
  title: {
    fontSize: 15 * scale,
    fontWeight: "600",
    marginTop: 2 * scale,
    color: "#111",
  },
  message: {
    fontSize: 14 * scale,
    color: "#555",
    marginTop: 2 * scale,
  },
  time: {
    fontSize: 12 * scale,
    color: "#888",
    marginTop: 6 * scale,
    alignSelf: "flex-end",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 50 * scale,
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    fontSize: 15 * scale,
  },
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F0F4F8",
  },
});

export default InboxScreen;