/* eslint-disable react-native/no-inline-styles */
"use client";

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
  Alert,
  Dimensions,
} from "react-native";
import { useRoute, useNavigation, RouteProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import firestore from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";
import Ionicons from "react-native-vector-icons/Ionicons";
import PostItem from "../components/PostItem";
import type { RootStackParamList } from "../@types/types";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const scale = SCREEN_WIDTH / 375;

type UserProfileRouteProp = RouteProp<RootStackParamList, "UserProfile">;
type UserProfileNavigationProp = NativeStackNavigationProp<RootStackParamList, "UserProfile">;

const UserProfileScreen = () => {
  const route = useRoute<UserProfileRouteProp>();
  const navigation = useNavigation<UserProfileNavigationProp>();
  const { userId } = route.params || {};
  const currentUser = auth().currentUser;

  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState<any>(null);
  const [posts, setPosts] = useState<any[]>([]);
  const [isFriend, setIsFriend] = useState(false);
  const [friendBoxVisible, setFriendBoxVisible] = useState(false);

  const Separator = () => <View style={styles.separator} />;

  // Lấy dữ liệu user & post
  useEffect(() => {
    if (!userId) {
      Alert.alert("Lỗi", "Không tìm thấy thông tin người dùng");
      navigation.goBack();
      return;
    }

    const unsubscribeUser = firestore()
      .collection("users")
      .doc(userId)
      .onSnapshot((doc) => {
        if (doc.exists()) setUserData(doc.data());
      });

    const unsubscribePosts = firestore()
      .collection("posts")
      .where("userId", "==", userId)
      .orderBy("createdAt", "desc")
      .onSnapshot((snapshot) => {
        const postList = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setPosts(postList);
        setLoading(false);
      });

    return () => {
      unsubscribeUser();
      unsubscribePosts();
    };
  }, [navigation, userId]);

  // Kiểm tra trạng thái bạn bè
  useEffect(() => {
    if (!currentUser?.uid) return;
    const unsubscribe = firestore()
      .collection("friends")
      .doc(currentUser.uid)
      .collection("list")
      .doc(userId)
      .onSnapshot((doc) => {
        setIsFriend(doc.exists);
      });
    return () => unsubscribe();
  }, [currentUser?.uid, userId]);

  const handleAddFriend = async () => {
    if (!currentUser) return;
    try {
      await firestore()
        .collection("friends")
        .doc(currentUser.uid)
        .collection("list")
        .doc(userId)
        .set({ createdAt: firestore.FieldValue.serverTimestamp() });
      await firestore()
        .collection("friends")
        .doc(userId)
        .collection("list")
        .doc(currentUser.uid)
        .set({ createdAt: firestore.FieldValue.serverTimestamp() });
      Alert.alert("Thành công", "Đã thêm bạn mới!");
    } catch (err) {
      console.error(err);
      Alert.alert("Lỗi", "Không thể thêm bạn");
    }
  };

  const handleRemoveFriend = async () => {
    if (!currentUser) return;
    try {
      await firestore()
        .collection("friends")
        .doc(currentUser.uid)
        .collection("list")
        .doc(userId)
        .delete();
      await firestore()
        .collection("friends")
        .doc(userId)
        .collection("list")
        .doc(currentUser.uid)
        .delete();
      setFriendBoxVisible(false);
      Alert.alert("Đã hủy kết bạn");
    } catch (err) {
      console.error(err);
      Alert.alert("Lỗi", "Không thể hủy kết bạn");
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2E7D32" />
        <Text style={{ marginTop: 10, color: "#555", fontSize: 14 * scale }}>Đang tải...</Text>
      </View>
    );
  }

  return (
    <FlatList
      ListHeaderComponent={
        <View>
          {/* Ảnh bìa & Avatar */}
          <View style={styles.coverContainer}>
            <View style={styles.header} />
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={22 * scale} color="#fff" />
            </TouchableOpacity>
            <View style={styles.avatarContainer}>
              <Image
                source={userData?.avatarURL ? { uri: userData.avatarURL } : require("../assets/images/avt.png")}
                style={styles.avatar}
              />
            </View>
          </View>

          {/* Thông tin */}
          <View style={styles.infoContainer}>
            <Text style={styles.name}>{userData?.name || "Người dùng"}</Text>
            <Text style={styles.title}>{userData?.title || "Người Dùng Mới"}</Text>
            {userData?.role && <Text style={styles.role}>{userData.role}</Text>}
            {userData?.email && <Text style={styles.email}>{userData.email}</Text>}

            <Separator />

            {/* Nút Kết bạn / Nhắn tin / Theo dõi */}
            <View style={styles.actionButtonsRow}>
              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: isFriend ? "#888" : "#2E7D32" }]}
                onPress={() => {
                  if (isFriend) setFriendBoxVisible(true);
                  else handleAddFriend();
                }}
              >
                <Text style={styles.actionButtonText}>{isFriend ? "Bạn bè" : "Kết bạn"}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: "#53a9dbff" }]}
                onPress={() =>
                  navigation.navigate("ChatScreen", {
                    userId,
                    userName: userData?.name || "Người dùng",
                    userAvatar: userData?.avatarURL,
                  })
                }
              >
                <Text style={styles.actionButtonText}>Nhắn tin</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: "#FFA000" }]}
                onPress={() => Alert.alert("Theo dõi", "Chức năng đang được phát triển.")}
              >
                <Text style={styles.actionButtonText}>Theo dõi</Text>
              </TouchableOpacity>
            </View>

            {/* Box lựa chọn Hủy kết bạn */}
            {friendBoxVisible && (
              <View style={styles.friendBox}>
                <TouchableOpacity style={styles.friendBoxButton} onPress={handleRemoveFriend}>
                  <Text style={styles.friendBoxText}>Hủy kết bạn</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.friendBoxButton, { backgroundColor: "#ccc" }]}
                  onPress={() => setFriendBoxVisible(false)}
                >
                  <Text style={styles.friendBoxText}>Đóng</Text>
                </TouchableOpacity>
              </View>
            )}

            <Separator />

            {/* Thống kê */}
            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>{userData?.maxPoints || 0}</Text>
                <Text style={styles.statLabel}>Điểm Cao Nhất</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>{userData?.followers?.length || 0}</Text>
                <Text style={styles.statLabel}>Người Theo Dõi</Text>
              </View>
            </View>
          </View>

          <Separator />

          {/* Tiêu đề bài viết */}
          <View style={styles.sectionHeader}>
            <Ionicons name="document-text-outline" size={18 * scale} color="#2E7D32" />
            <Text style={styles.sectionTitle}>Bài viết</Text>
          </View>
        </View>
      }
      data={posts}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <PostItem
          id={item.id}
          userId={item.userId}
          name={item.name}
          content={item.content}
          createdAt={item.createdAt}
          likes={item.likes?.length || 0}
          likedBy={item.likedBy || []}
          comments={item.comments || []}
          caption={item.caption}
          imageURL={item.image}
        />
      )}
      ListEmptyComponent={
        <View style={{ alignItems: "center", marginTop: 20 * scale }}>
          <Text style={{ color: "#888", fontSize: 14 * scale }}>Chưa có bài viết nào</Text>
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: {
    backgroundColor: "#2e7d32",
    padding: 10 * scale,
    borderBottomLeftRadius: 20 * scale,
    borderBottomRightRadius: 20 * scale,
    marginBottom: 15 * scale,
    height: 120 * scale,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  coverContainer: { position: "relative", backgroundColor: "#ccc" },
  separator: {
    height: 1,
    width: "90%",
    backgroundColor: "#ccc",
    alignSelf: "center",
    marginVertical: 10 * scale,
    borderRadius: 1,
  },
  backButton: {
    position: "absolute",
    top: 15 * scale,
    left: 15 * scale,
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 6 * scale,
    borderRadius: 20 * scale,
  },
  avatarContainer: {
    position: "absolute",
    bottom: -60 * scale,
    left: SCREEN_WIDTH / 2 - 60 * scale,
    width: 120 * scale,
    height: 120 * scale,
    // borderRadius: 60 * scale,
    // borderWidth: 3 * scale,
    // borderColor: "#fff",
    overflow: "hidden",
  },
  avatar: { width: 120 * scale, height: 120 * scale, borderRadius: 60 * scale, resizeMode: "cover", borderColor: "#fff", borderWidth: 3 * scale },
  infoContainer: { marginTop: 60 * scale, paddingHorizontal: 20 * scale, alignItems: "center" },
  name: { fontSize: 28 * scale, fontWeight: "bold", color: "#333" },
  title: { fontSize: 18 * scale, fontWeight: "bold", color: "#2e7d32" },
  role: { fontSize: 14 * scale, color: "#666", marginTop: 4 * scale },
  email: { fontSize: 13 * scale, color: "#888", marginTop: 2 * scale },
  statsRow: { flexDirection: "row", marginTop: 12 * scale, width: "100%" },
  statBox: { flex: 1, alignItems: "center" },
  statValue: { fontSize: 16 * scale, fontWeight: "bold", color: "#2E7D32" },
  statLabel: { fontSize: 12 * scale, color: "#666" },
  sectionHeader: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20 * scale, marginTop: 20 * scale, marginBottom: 8 * scale },
  sectionTitle: { fontSize: 22 * scale, fontWeight: "bold", color: "#2E7D32", marginLeft: 6 * scale },
  actionButtonsRow: { flexDirection: "row", justifyContent: "center", alignItems: "center", marginVertical: 10 * scale, gap: 10 * scale },
  actionButton: { paddingVertical: 8 * scale, paddingHorizontal: 16 * scale, borderRadius: 20 * scale },
  actionButtonText: { color: "#fff", fontWeight: "bold", fontSize: 14 * scale },
  friendBox: {
    position: "absolute",
    top: 70 * scale,
    right: 20 * scale,
    backgroundColor: "#fff",
    padding: 10 * scale,
    borderRadius: 8 * scale,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    zIndex: 10,
  },
  friendBoxButton: {
    paddingVertical: 8 * scale,
    paddingHorizontal: 16 * scale,
    backgroundColor: "#e53935",
    borderRadius: 6 * scale,
    marginVertical: 4 * scale,
  },
  friendBoxText: { color: "#fff", fontWeight: "bold", textAlign: "center" },
});

export default UserProfileScreen;
