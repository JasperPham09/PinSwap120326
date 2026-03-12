import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Image,
  ActivityIndicator,
  Alert,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import firestore from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../@types/types";

// Tabs
const TABS = ["Tìm bạn", "Bạn bè", "Yêu cầu"];

type UserItem = {
  id: string;
  name?: string;
  email?: string;
  avatarURL?: string;
};

type FriendsScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "FriendsScreen"
>;

const FriendsScreen = () => {
  const navigation = useNavigation<FriendsScreenNavigationProp>();
  const currentUser = auth().currentUser;
  const [activeTab, setActiveTab] = useState("Tìm bạn");
  const [searchText, setSearchText] = useState("");
  const [allUsers, setAllUsers] = useState<UserItem[]>([]);
  const [friends, setFriends] = useState<string[]>([]);
  const [requests, setRequests] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // load users + friends + requests
  useEffect(() => {
    const fetchData = async () => {
      if (!currentUser) return;
      try {
        // lấy tất cả users
        const snapshot = await firestore().collection("users").get();
        const users: UserItem[] = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as UserItem[];
        setAllUsers(users);

        // lấy friends và requests
        const frDoc = await firestore()
          .collection("friends")
          .doc(currentUser.uid)
          .get();

        if (frDoc.exists()) {
          const data = frDoc.data() || {};
          setFriends(data.friends || []);
          setRequests(data.requests || []);
        } else {
          setFriends([]);
          setRequests([]);
        }
      } catch (error) {
        console.error("Lỗi load dữ liệu:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [currentUser]);

  // gửi yêu cầu kết bạn
  const handleAddFriend = async (friendId: string) => {
    if (!currentUser) return;
    try {
      const friendRef = firestore().collection("friends").doc(friendId);

      await friendRef.set(
        {
          requests: firestore.FieldValue.arrayUnion(currentUser.uid),
        },
        { merge: true }
      );

      Alert.alert("Đã gửi lời mời kết bạn!");
    } catch (err) {
      console.error("Lỗi gửi lời mời:", err);
    }
  };

  // chấp nhận lời mời
  const handleAcceptRequest = async (userId: string) => {
    if (!currentUser) return;
    try {
      const myRef = firestore().collection("friends").doc(currentUser.uid);
      const friendRef = firestore().collection("friends").doc(userId);

      await myRef.set(
        {
          friends: firestore.FieldValue.arrayUnion(userId),
          requests: firestore.FieldValue.arrayRemove(userId),
        },
        { merge: true }
      );

      await friendRef.set(
        {
          friends: firestore.FieldValue.arrayUnion(currentUser.uid),
        },
        { merge: true }
      );

      setFriends((prev) => [...prev, userId]);
      setRequests((prev) => prev.filter((id) => id !== userId));
    } catch (err) {
      console.error("Lỗi chấp nhận:", err);
    }
  };

  // từ chối lời mời
  const handleRejectRequest = async (userId: string) => {
    if (!currentUser) return;
    try {
      const myRef = firestore().collection("friends").doc(currentUser.uid);
      await myRef.set(
        {
          requests: firestore.FieldValue.arrayRemove(userId),
        },
        { merge: true }
      );
      setRequests((prev) => prev.filter((id) => id !== userId));
    } catch (err) {
      console.error("Lỗi từ chối:", err);
    }
  };

  const renderUserItem = ({ item }: { item: UserItem }) => {
    const isRequest = activeTab === "Yêu cầu";

    return (
      <View style={styles.userItem}>
        <Image
          source={
            item.avatarURL
              ? { uri: item.avatarURL }
              : require("../assets/images/avt.png")
          }
          style={styles.avatar}
        />
        <View style={{ flex: 1 }}>
          <TouchableOpacity onPress={() => navigation.navigate("UserProfile", { userId: item.id })}><Text style={styles.name}>{item.name || "Ẩn danh"}</Text></TouchableOpacity>
          <Text style={styles.email}>{item.email}</Text>
        </View>
        {activeTab === "Tìm bạn" && (
          <TouchableOpacity
            onPress={() => handleAddFriend(item.id)}
            style={styles.addBtn}
          >
            <Ionicons name="person-add" size={20} color="#fff" />
          </TouchableOpacity>
        )}

        {isRequest && (
          <View style={styles.requestActions}>
            <TouchableOpacity
              onPress={() => handleAcceptRequest(item.id)}
              style={styles.acceptBtn}
            >
              <Ionicons name="checkmark" size={20} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleRejectRequest(item.id)}
              style={styles.rejectBtn}
            >
              <Ionicons name="close" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };

  const getTabData = () => {
    if (activeTab === "Tìm bạn") {
      return allUsers.filter(
        (u) =>
          u.id !== currentUser?.uid &&
          u.name?.toLowerCase().includes(searchText.toLowerCase()) &&
          !friends.includes(u.id) &&
          !requests.includes(u.id)
      );
    } else if (activeTab === "Bạn bè") {
      return allUsers.filter((u) => friends.includes(u.id));
    } else if (activeTab === "Yêu cầu") {
      return allUsers.filter((u) => requests.includes(u.id));
    }
    return [];
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#4CAF50" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.canGoBack() && navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bạn bè</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[styles.tabItem, activeTab === tab && styles.activeTab]}
          >
            <Text
              style={activeTab === tab ? styles.activeTabText : styles.tabText}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Search */}
      {activeTab === "Tìm bạn" && (
        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color="#888" />
          <TextInput
            style={styles.searchInput}
            placeholder="Tìm tên người dùng..."
            placeholderTextColor="#999"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
      )}

      {/* Danh sách người dùng */}
      <FlatList
        data={getTabData()}
        keyExtractor={(item) => item.id}
        renderItem={renderUserItem}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Không có người dùng nào.</Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E8F5E9" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    height: 60,
    backgroundColor: "#2e7d32",
    borderBottomWidth: 1,
    borderColor: "#c8e6c9",
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
  },
  tabs: {
    flexDirection: "row",
    marginBottom: 12,
    justifyContent: "space-around",
  },
  tabItem: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 18,
    backgroundColor: "#c8e6c9",
  },
  activeTab: { backgroundColor: "#66bb6a" },
  tabText: { color: "#333", fontSize: 14 },
  activeTabText: { color: "#fff", fontWeight: "bold" },
  searchBox: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 8,
    alignItems: "center",
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    marginHorizontal: 15,
    paddingVertical: 2,
  },
  searchInput: {
    marginLeft: 8,
    flex: 1,
    fontSize: 16,
  },
  userItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginVertical: 6,
    padding: 10,
    borderRadius: 10,
    elevation: 2,
    marginHorizontal: 10,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    marginRight: 10,
  },
  name: { fontWeight: "bold", fontSize: 15 },
  email: { color: "#666", fontSize: 12 },
  addBtn: {
    backgroundColor: "#4CAF50",
    padding: 8,
    borderRadius: 20,
  },
  requestActions: {
    flexDirection: "row",
  },
  acceptBtn: {
    backgroundColor: "#4CAF50",
    padding: 8,
    borderRadius: 20,
    marginRight: 6,
  },
  rejectBtn: {
    backgroundColor: "#f44336",
    padding: 8,
    borderRadius: 20,
  },
  emptyText: {
    textAlign: "center",
    color: "#888",
    marginTop: 20,
  },
});

export default FriendsScreen;
