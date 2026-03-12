/* eslint-disable @typescript-eslint/no-unused-vars */

import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

// Giả lập dữ liệu thông báo
const MOCK_NOTIFICATIONS = [
  {
    id: "1",
    userName: "Minh Tuấn",
    avatarURL: "https://i.imgur.com/4ZQZ4Zy.png",
    type: "like",
    content: "đã thích bài viết của bạn.",
    timestamp: "5 phút trước",
  },
  {
    id: "2",
    userName: "Thảo My",
    avatarURL: "https://i.imgur.com/4ZQZ4Zy.png",
    type: "comment",
    content: "đã bình luận: “Hay quá!”",
    timestamp: "1 giờ trước",
  },
  {
    id: "3",
    userName: "Ngọc Hân",
    avatarURL: "https://i.imgur.com/4ZQZ4Zy.png",
    type: "friend_request",
    content: "đã gửi lời mời kết bạn.",
    timestamp: "2 giờ trước",
  },
];

const NotificationScreen = () => {
  const navigation = useNavigation();
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const renderItem = ({ item }: { item: typeof MOCK_NOTIFICATIONS[0] }) => (
    <View style={styles.notificationItem}>
      <Image source={{ uri: item.avatarURL }} style={styles.avatar} />
      <View style={{ flex: 1 }}>
        <Text style={styles.content}>
          <Text style={styles.name}>{item.userName} </Text>
          {item.content}
        </Text>
        <Text style={styles.timestamp}>{item.timestamp}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#2e7d32" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Thông báo</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Danh sách thông báo */}
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Bạn chưa có thông báo nào.</Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8F5E9",
    padding: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2e7d32",
  },
  notificationItem: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    alignItems: "center",
    elevation: 2,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    marginRight: 12,
  },
  name: {
    fontWeight: "bold",
    fontSize: 15,
  },
  content: {
    fontSize: 15,
    color: "#333",
  },
  timestamp: {
    fontSize: 12,
    color: "#888",
    marginTop: 4,
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    marginTop: 30,
    fontSize: 15,
  },
});

export default NotificationScreen;
