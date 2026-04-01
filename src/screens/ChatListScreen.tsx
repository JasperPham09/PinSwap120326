/* eslint-disable react-native/no-inline-styles */
"use client";

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  TextInput,
  Image,
  ActivityIndicator,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import firestore from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList, User } from "../@types/types";

const ChatListScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = auth().currentUser;
    if (!currentUser) return;

    // Lắng nghe realtime danh sách bạn bè
    const unsubscribeFriends = firestore()
      .collection("friends")
      .doc(currentUser.uid)
      .collection("list")
      .onSnapshot(async (friendsSnap) => {
        const friendIds = friendsSnap.docs.map((doc) => doc.id);

        if (friendIds.length === 0) {
          setUsers([]);
          setLoading(false);
          return;
        }

        try {
          // Xử lý giới hạn 30 ID của Firestore bằng cách chia nhỏ mảng
          const chunks = [];
          for (let i = 0; i < friendIds.length; i += 30) {
            chunks.push(friendIds.slice(i, i + 30));
          }

          const allUsers: User[] = [];
          for (const chunk of chunks) {
            const usersSnap = await firestore()
              .collection("users")
              .where(firestore.FieldPath.documentId(), "in", chunk)
              .get();

            usersSnap.docs.forEach((doc) => {
              allUsers.push({ uid: doc.id, ...doc.data() } as User);
            });
          }

          setUsers(allUsers);
        } catch (err) {
          console.error("Lỗi lấy thông tin bạn bè:", err);
        } finally {
          setLoading(false);
        }
      });

    return () => unsubscribeFriends(); // Hủy lắng nghe khi thoát màn hình
  }, []);

  const filteredUsers = users.filter((u) =>
    u.name?.toLowerCase().includes(search.toLowerCase())
  );

  const renderItem = ({ item }: { item: User }) => (
    <TouchableOpacity
      style={styles.userItem}
      activeOpacity={0.7}
      onPress={() =>
        navigation.navigate("ChatScreen", {
          userId: item.uid,
          userName: item.name,
          userAvatar: item.avatar ?? undefined,
        })
      }
    >
      <Image
        source={
          item.avatar
            ? { uri: item.avatar }
            : require("../assets/images/avt.png")
        }
        style={styles.avatar}
      />
      <View style={styles.userInfo}>
        <Text style={styles.userName}>{item.name}</Text>
        <Text style={styles.lastMessage} numberOfLines={1}>
           Bấm để trò chuyện
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color="#ccc" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>

        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color="#999" style={{ marginRight: 8 }} />
          <TextInput
            style={styles.searchInput}
            placeholder="Tìm kiếm bạn bè..."
            placeholderTextColor="#999"
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      {loading ? (
        <View style={styles.emptyContainer}>
          <ActivityIndicator size="large" color="#4CAF50" />
        </View>
      ) : (
        <FlatList
          data={filteredUsers}
          keyExtractor={(item) => item.uid}
          renderItem={renderItem}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="people-outline" size={60} color="#ddd" />
              <Text style={styles.emptyText}>Chưa có bạn bè nào</Text>
            </View>
          }
        />
      )}
    </View>
  );
};

// ... Styles giữ nguyên hoặc tinh chỉnh nhẹ như bản trên
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 12 },
  searchRow: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 45,
  },
  searchInput: { flex: 1, fontSize: 16, color: "#333" },
  backButton: {
    marginRight: 10,
    backgroundColor: "#4CAF50",
    width: 45,
    height: 45,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  userItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  avatar: { width: 55, height: 55, borderRadius: 27.5, marginRight: 15 },
  userInfo: { flex: 1 },
  userName: { fontSize: 17, fontWeight: "bold", color: "#333" },
  lastMessage: { fontSize: 14, color: "#999", marginTop: 3 },
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center", marginTop: 100 },
  emptyText: { marginTop: 10, color: "#999", fontSize: 16 },
});

export default ChatListScreen;