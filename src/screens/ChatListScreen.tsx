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
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import firestore from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList, User } from "../@types/types";

const ChatListScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState<User[]>([]);
  const [, setCurrentUid] = useState<string | null>(null);

  useEffect(() => {
    const currentUser = auth().currentUser;
    if (!currentUser) return;
    setCurrentUid(currentUser.uid);

    const fetchFriends = async () => {
      try {
        // Lấy danh sách bạn bè (id)
        const friendsSnap = await firestore()
          .collection("friends")
          .doc(currentUser.uid)
          .collection("list")
          .get();

        const friendIds = friendsSnap.docs.map((doc) => doc.id);

        if (friendIds.length === 0) {
          setUsers([]);
          return;
        }

        // Lấy thông tin user theo danh sách friendIds
        const usersSnap = await firestore()
          .collection("users")
          .where(firestore.FieldPath.documentId(), "in", friendIds)
          .get();

        const data = usersSnap.docs.map((doc) => ({
          uid: doc.id,
          ...doc.data(),
        })) as User[];

        setUsers(data);
      } catch (err) {
        console.error("Lỗi lấy bạn bè:", err);
      }
    };

    fetchFriends();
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
        <Text style={styles.lastMessage}>Bấm để trò chuyện</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#aaa" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Search bar + Back button */}
      <View style={styles.searchRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>

        <View style={styles.searchBar}>
          <Ionicons
            name="search"
            size={20}
            color="#666"
            style={{ marginRight: 6 }}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Tìm kiếm bạn bè..."
            placeholderTextColor="#999"
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      {/* Danh sách user */}
      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => item.uid}
        renderItem={renderItem}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="people-outline" size={50} color="#aaa" />
            <Text style={styles.emptyText}>Không có bạn bè nào</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 12 },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f1f1f1",
    borderRadius: 25,
    paddingHorizontal: 12,
    height: 42,
  },
  searchInput: { flex: 1, fontSize: 15 },
  backButton: {
    marginRight: 10,
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 25,
  },
  userItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
  userInfo: { flex: 1 },
  userName: { fontSize: 16, fontWeight: "600", color: "#333" },
  lastMessage: { fontSize: 13, color: "#777", marginTop: 2 },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 50,
  },
  emptyText: { marginTop: 8, color: "#666", fontSize: 15 },
});

export default ChatListScreen;
