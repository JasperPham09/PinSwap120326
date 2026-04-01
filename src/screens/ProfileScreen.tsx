"use client"

import React from "react"
import { useState, useEffect, useCallback } from "react"
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Alert,
  Image,
  ScrollView,
  ActivityIndicator,
  Modal,
  StatusBar,
  RefreshControl,
} from "react-native"
import Ionicons from "react-native-vector-icons/Ionicons"
import { useNavigation, useFocusEffect } from "@react-navigation/native"
import { db } from "../services/firebaseConfigApp"
import auth from "@react-native-firebase/auth"
import firestore from "@react-native-firebase/firestore"
// import { launchImageLibrary } from "react-native-image-picker"
// import { supabase } from "../utils/supabaseClient"
// import uuid from "react-native-uuid"
import type { StackNavigationProp } from "@react-navigation/stack"
import type { RootStackParamList } from "../@types/types"
import { updateMaxPointsAndTitleIfNeeded } from "../utils/updateMaxPointsIfNeeded"
import { Dimensions, PixelRatio } from "react-native"
// import { get } from "react-native/Libraries/TurboModule/TurboModuleRegistry"

interface PostComment {
  id: string
  userId: string
  userName: string
  content: string
  createdAt: any
}

interface UserProfile {
  uid: string
  name: string
  email: string
  title: string
  points: number
  maxPoints: number
  followers: string[]
  following: string[]
  rank: number
  avatar?: string | null
  bio?: string
  createdAt: any 
  updatedAt: any 
}

interface Post {
  id: string
  userId: string
  caption: string
  image?: string | null
  createdAt: any
  likedBy: string[]
  comments: PostComment[]
}

const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [, setUserData] = useState<any>(null);
  const [userRank, setUserRank] = useState<number | null>(null);
  const { width: SCREEN_WIDTH } = Dimensions.get("window");
  const scaleFont = (size: number) => size * (SCREEN_WIDTH / 375);
  const styles = getStyles(scaleFont);

 useEffect(() => {
  const unsubscribeAuth = auth().onAuthStateChanged(async (authUser) => {
    if (authUser) {
      setCurrentUser(authUser);
      const updatedUserData = await updateMaxPointsAndTitleIfNeeded(authUser.uid);
      if (updatedUserData) {
        setUser(updatedUserData as any);
        setAvatarUrl(updatedUserData.avatar || null);
      }
      fetchUserPosts(authUser.uid);
      fetchUserAndRank();
    } else {
      setCurrentUser(null);
      setUser(null);
      setAvatarUrl(null);
      setPosts([]);
      setUserRank(null);
      setLoading(false);
    }
  });

  return () => unsubscribeAuth();
}, []);

  useFocusEffect(
    useCallback(() => {
      if (currentUser) {
        fetchUserProfile(currentUser.uid);
        fetchUserPosts(currentUser.uid);
        fetchUserAndRank();
      }
    }, [currentUser]),
  );

  const fetchUserProfile = async (uid: string) => {
    try {
      setLoading(true);
      const userDoc = await db.collection("users").doc(uid).get();
      if (userDoc.exists()) {
        const userData = userDoc.data() as UserProfile;
        setUser(userData);
        setAvatarUrl(userData.avatar || null);
      }
    } catch (error) {
      console.error("Error fetching user profile:", error);
      Alert.alert("Lỗi", "Không thể tải thông tin người dùng");
    } finally {
      setLoading(false);
    }
  };
  
  const fetchUserAndRank = async () => {
    try {
      const userId = auth().currentUser?.uid;
      if (!userId || !user?.maxPoints) return;

      const snapshot = await firestore()
        .collection("users")
        .where("maxPoints", ">", user.maxPoints)
        .count()
        .get();

      const rank = snapshot.data().count + 1;
      setUserRank(rank);
    } catch (err) {
      console.log("⚠️ Không thể lấy hạng (có thể do đã đăng xuất hoặc thiếu Index)");
    }
  };

  const onRefresh = async () => {
    if (!currentUser) return
    setRefreshing(true)
    await fetchUserProfile(currentUser.uid)
    fetchUserPosts(currentUser.uid)
    await fetchUserAndRank()
    setRefreshing(false)
    getTitleFromPoints(currentUser.uid)
  }

  const fetchUserPosts = (uid: string) => {
    const unsubscribe = db
      .collection("posts")
      .where("userId", "==", uid)
      .orderBy("createdAt", "desc")
      .onSnapshot(
        (snapshot) => {
          const userPosts = snapshot.docs.map((doc) => ({
            id: doc.id,
            userId: doc.data().userId,
            caption: doc.data().caption,
            image: doc.data().image || null,
            createdAt: doc.data().createdAt,
            likedBy: doc.data().likedBy || [],
            comments: doc.data().comments || [],
          })) as Post[]
          setPosts(userPosts)
        },
        (error) => {
          console.error("Error fetching posts:", error)
        },
      )
    return unsubscribe
  }

  useEffect(() => {
    if (user?.maxPoints !== undefined) {
      fetchUserAndRank();
    }
  }, [user?.maxPoints]);

  const confirmLogout = async () => {
    setShowSettingsModal(false)
    Alert.alert("Đăng xuất", "Bạn có chắc chắn muốn đăng xuất?", [
      { text: "Hủy", style: "cancel" },
      {
        text: "Đăng xuất",
        style: "destructive",
        onPress: async () => {
          try {
            await auth().signOut()
          } catch (error) {
            Alert.alert("Lỗi", "Không thể đăng xuất")
          }
        },
      },
    ])
  }

  const handleLikeUnlikePost = async (postId: string, likedBy: string[]) => {
  if (!currentUser) {
    Alert.alert("Lỗi", "Bạn cần đăng nhập để thực hiện hành động này.")
    return
  }
  const userId = currentUser.uid
  const postRef = db.collection("posts").doc(postId)

  setPosts((prevPosts) =>
    prevPosts.map((post) =>
      post.id === postId
        ? {
            ...post,
            likedBy: likedBy.includes(userId)
              ? likedBy.filter((id) => id !== userId)
              : [...likedBy, userId],
          }
        : post
    )
  )

  try {
    if (likedBy.includes(userId)) {
      await postRef.update({
        likedBy: firestore.FieldValue.arrayRemove(userId),
      })
    } else {
      await postRef.update({
        likedBy: firestore.FieldValue.arrayUnion(userId),
      })
    }
  } catch (error) {
    console.error("Error liking/unliking post:", error)
    Alert.alert("Lỗi", "Không thể cập nhật trạng thái like.")
  }
}

  const handleOpenSettings = () => {
    setShowSettingsModal(true)
  }

  const handleEditProfile = () => {
    setShowSettingsModal(false)
    navigation.navigate("EditProfileScreen")
  }

  const formatTime = (timestamp: any) => {
    if (!timestamp) return "Đang cập nhật"
    let date: Date
    try {
      if (timestamp.toDate) {
        date = timestamp.toDate()
      } else if (timestamp instanceof Date) {
        date = timestamp
      } else {
        date = new Date(timestamp)
      }
      const now = new Date()
      const diffMs = now.getTime() - date.getTime()
      const diffSec = Math.floor(diffMs / 1000)
      const diffMin = Math.floor(diffSec / 60)
      const diffHour = Math.floor(diffMin / 60)
      const diffDay = Math.floor(diffHour / 24)
      if (diffDay < 1) {
        if (diffHour < 1) {
          if (diffMin < 1) return "Vừa xong"
          return `${diffMin} phút trước`
        }
        return `${diffHour} giờ trước`
      }
      if (diffDay < 7) {
        return `${diffDay} ngày trước`
      }
      const d = date.getDate().toString().padStart(2, "0")
      const m = (date.getMonth() + 1).toString().padStart(2, "0")
      const y = date.getFullYear().toString().slice(-2)
      return `${d}/${m}/${y}`
    } catch (error) {
      return "Đang cập nhật"
    }
  }

  const renderPostItem = ({ item }: { item: Post }) => {
    const hasLiked = item.likedBy && currentUser && item.likedBy.includes(currentUser.uid);
    const likeIconName = hasLiked ? "heart" : "heart-outline";
    const likeIconColor = hasLiked ? "#E53935" : "#666";
    return (
      <View style={styles.postCard}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Image
              source={user?.avatar ? { uri: user.avatar } : require("../assets/images/avt.png")}
              style={styles.postAvatar}
            />
            <View>
              <Text style={styles.username}>{user?.name || "@User"}</Text>
              <Text style={styles.time}>{formatTime(item.createdAt)}</Text>
            </View>
          </View>
          {item.userId === currentUser?.uid && (
            <TouchableOpacity onPress={() => handleDeletePost(item.id)} style={styles.deletePostButton}>
              <Ionicons name="trash-outline" size={20} color="#E57373" />
            </TouchableOpacity>
          )}
        </View>
        <Text style={styles.caption}>{item.caption || "Không có chú thích"}</Text>
        {item.image && (
          <Image
            source={{ uri: item.image }}
            style={styles.postImage}
            resizeMode="cover"
          />
        )}
        <View style={styles.iconRow}>
          <TouchableOpacity
            style={styles.interactionButton}
            onPress={() => handleLikeUnlikePost(item.id, item.likedBy)}
          >
            <Ionicons name={likeIconName} size={22} color={likeIconColor} />
            <Text style={[styles.iconText, { color: likeIconColor }]}>{item.likedBy?.length ?? 0}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.interactionButton, styles.iconSpacing]}
            onPress={() => {
              navigation.navigate("CommentScreen", {
                postId: item.id,
                comments: item.comments.map((c) => ({
                  id: c.id,
                  userId: c.userId,
                  userName: c.userName,
                  content: c.content,
                  createdAt: c.createdAt,
                })),
              });
            }}
          >
            <Ionicons name="chatbubble-outline" size={20} color="#666" />
            <Text style={styles.iconText}>{item.comments?.length ?? 0}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const handleDeletePost = async (postId: string) => {
    Alert.alert("Xóa bài viết", "Bạn có chắc chắn muốn xóa bài viết này?", [
      { text: "Hủy", style: "cancel" },
      {
        text: "Xóa",
        style: "destructive",
        onPress: async () => {
          try {
            await db.collection("posts").doc(postId).delete()
          } catch (error) {
            Alert.alert("Lỗi", "Không thể xóa bài viết!")
          }
        },
      },
    ])
  }

if (loading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color="#2e7d32" />
        <Text style={styles.loadingText}>Đang tải thông tin...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#2e7d32" />}
    >
      <StatusBar barStyle="light-content" backgroundColor="#2e7d32" />
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          {/* <Image source={avatarUrl ? { uri: avatarUrl } : require("../assets/images/avt.png")} style={styles.avatar} /> */}
          {avatarUrl ? (
          <Image
            source={{ uri: avatarUrl }}
            style={styles.avatar}
          />
        ) : (
          <Ionicons
            name="person-circle-outline"
            size={100}
            color="white"
            style={styles.avatar2}
          />
        )}
        </View>
        <View style={styles.infoContainer}>
          <Text style={styles.usernameBig}>{user?.name || "Người mới"}</Text>
          <Text style={styles.role}>{user?.title || "Người mới"}</Text>
          <Text style={styles.bioText}>{user?.bio || "Chưa có tiểu sử"}</Text>
          <View style={[{marginTop: "2%"}]}>
            <Text style={styles.statLabel}>
            {`Theo dõi: ${Array.isArray(user?.followers) ? user.followers.length : 0}      Đang theo dõi: ${Array.isArray(user?.following) ? user.following.length : 0}`}
            </Text>             
          </View>
        </View>
        <TouchableOpacity onPress={handleOpenSettings} style={styles.settingsIcon}>
          <Ionicons name="settings-outline" size={24} color="white" />
        </TouchableOpacity>
      </View>
      <View style={styles.statContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Kỷ lục: {user?.maxPoints}</Text>
              {/* <Text style={styles.statValue}>{user?.maxPoints}</Text> */}
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Tích lũy: {user?.points}</Text>
              {/* <Text style={styles.statValue}>{user?.points}</Text> */}
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Xếp hạng: {userRank ?? "--"}</Text>
            </View>
          </View>
      <View style={styles.navMenu}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("ProfileStack", { screen: "GuideScreen" })}
        >
          <Ionicons name="clipboard-outline" size={24} color="#2e7d32" />
          <Text style={styles.navText}>Hướng dẫn</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("ProfileStack", { screen: "RequestScreen" })}
        >
          <Ionicons name="leaf-outline" size={24} color="#2e7d32" />
          <Text style={styles.navText}>Thu gom</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("ProfileStack", { screen: "RedeemScreen" })}
        >
          <Ionicons name="gift-outline" size={24} color="#2e7d32" />
          <Text style={styles.navText}>Đổi quà</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("ProfileStack", { screen: "LearnScreen" })}
        >
          <Ionicons name="book-outline" size={24} color="#2e7d32" />
          <Text style={styles.navText}>Học tập</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("ProfileStack", { screen: "HistoryScreen" })}
        >
          <Ionicons name="time-outline" size={24} color="#2e7d32" />
          <Text style={styles.navText}>Lịch sử</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("ProfileStack", { screen: "GroupScreen" })}
        >
          <Ionicons name="people-outline" size={24} color="#2e7d32" />
          <Text style={styles.navText}>Hội nhóm</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.postsSectionHeader}>
        <Text style={styles.postsSectionTitle}>Bài viết của bạn</Text>
      </View>
      <FlatList
        data={posts}
        renderItem={renderPostItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        ListEmptyComponent={
            <Text style={styles.noPostsText}>Chưa có bài viết nào.</Text>
        }
        />
      {/* Settings Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={showSettingsModal}
        onRequestClose={() => setShowSettingsModal(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowSettingsModal(false)}
        >
          <View style={styles.settingsModalContainer}>
            <Text style={styles.modalTitle}>Cài Đặt</Text>
            <TouchableOpacity style={styles.modalOption} onPress={handleEditProfile}>
              <Ionicons name="pencil-outline" size={22} color="#333" />
              <Text style={styles.modalOptionText}>Chỉnh Sửa Hồ Sơ</Text>
            </TouchableOpacity>
            {/* <TouchableOpacity style={styles.modalOption} onPress={handleChangeAvatar}>
              <Ionicons name="image-outline" size={22} color="#333" />
              <Text style={styles.modalOptionText}>Đổi Ảnh Đại Diện</Text>
            </TouchableOpacity> */}
            <TouchableOpacity style={styles.modalOption} onPress={confirmLogout}>
              <Ionicons name="log-out-outline" size={22} color="#D32F2F" />
              <Text style={[styles.modalOptionText, { color: "#D32F2F" }]}>Đăng Xuất</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalCloseButton} onPress={() => setShowSettingsModal(false)}>
              <Text style={styles.modalCloseButtonText}>Hủy</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </ScrollView>
  )
}

const getStyles = (scaleFont: (size: number) => number) => {
  const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");
  
  return StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5E6",
  },
  centered: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
  },
  header: {
    backgroundColor: "#2e7d32",
    paddingTop: SCREEN_HEIGHT * 0.05,
    paddingHorizontal: 20,
    paddingBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 5,
  },
  avatarContainer: {
    position: "relative",
    marginRight: 15,
    marginTop: -50,
  },
  avatar: {
    width: SCREEN_WIDTH * 0.22,
    height: SCREEN_WIDTH * 0.22,
    borderRadius: (SCREEN_WIDTH * 0.22) / 2,
    borderWidth: 3,
    borderColor: "#fff",
    marginTop: "30%",
  },
  avatar2: {
    width: SCREEN_WIDTH * 0.22,
    height: SCREEN_WIDTH * 0.22,
    borderRadius: (SCREEN_WIDTH * 0.22) / 2,
    borderColor: "#fff",
  },
  editAvatarIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#2e7d32",
    borderRadius: 15,
    padding: 6,
    borderWidth: 2,
    borderColor: "#fff",
  },
  infoContainer: {
    flex: 1,
    alignItems: "flex-start",
    marginLeft: 10,
    marginTop: -20,
    paddingRight: 20,
    justifyContent: "center",
    flexDirection: "column",
    flexWrap: "wrap",
  },
  settingsIcon: {
    padding: 8,
    backgroundColor: "#244a1eff",
    borderRadius: 20,
    elevation: 3,
    marginLeft: "auto",
  },
  title: {
    fontSize: 20,
    color: "#DCE775",
    fontWeight: "600",
    marginBottom: 4,
    alignItems: "center",
  },
  usernameBig: {
    fontSize: scaleFont(24),
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 4,
  },
  role: {
    fontSize: scaleFont(13),
    color: "#CFD8DC",
    fontWeight: "500",
    marginBottom: 6,
  },
  bioText: {
    fontSize: scaleFont(13),
    color: "#E0E0E0",
    fontStyle: "italic",
    marginBottom: 8,
  },
  statsRow: {
    flexDirection: "row",
    marginTop: 8,
    gap: 15,
    justifyContent: "space-between",
    width: "100%",
    paddingRight: 20,
  },
  statItem: {
    fontSize: scaleFont(12),
    color: "#fff",
    fontWeight: "bold",
    flex: 1,
    textAlign: 'center',
    alignItems: 'center',
  },
  statContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: "3%",
    flex: 1,
    width: "90%",
    backgroundColor: "#4f9854",
    alignContent: "center",
    alignSelf: "center",
    paddingVertical: "2%",
    borderRadius: 20,
  },
  statLabel: {
    color: "#fff",
    fontSize: 12,
  },
  statValue: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
  navMenu: {
    backgroundColor: "#e2f8e4ff",
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 15,
    marginHorizontal: 15,
    borderRadius: 15,
    marginTop: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  navItem: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    paddingVertical: 5,
  },
  navText: {
    fontSize: scaleFont(10),
    color: "#388E3C",
    fontWeight: "600",
  },
  postsSectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 15,
    marginTop: 20,
    marginBottom: 10,
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },
  postsSectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  postCard: {
    backgroundColor: "#fff",
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 15,
    padding: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  postAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#eee",
  },
  username: {
    fontWeight: "bold",
    fontSize: 15,
    color: "#212121",
  },
  time: {
    color: "#757575",
    fontSize: 11,
    marginTop: 2,
  },
  deletePostButton: {
    padding: 6,
    borderRadius: 5,
    backgroundColor: "#FFEBEE",
  },
  caption: {
    marginTop: 10,
    fontSize: 14,
    color: "#424242",
    lineHeight: 20,
  },
  postImage: {
    width: "100%",
    aspectRatio: 1, 
    borderRadius: 10,
    marginTop: 12,
    backgroundColor: "#f9f9f9",
  },
  iconRow: {
    flexDirection: "row",
    marginTop: 15,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#F5F5F5",
    paddingTop: 10,
  },
  iconText: {
    marginLeft: 5,
    fontSize: 13,
    color: "#616161",
    fontWeight: "500",
  },
  iconSpacing: {
    marginLeft: 20,
  },
  noPostsText: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 15,
    color: "#757575",
    fontStyle: "italic",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  settingsModalContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 25,
    paddingBottom: 40,
    alignItems: "center",
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    paddingBottom: 10,
    width: "100%",
    textAlign: "center",
  },
  modalOption: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#F5F5F5",
  },
  modalOptionText: {
    fontSize: 16,
    color: "#333",
    marginLeft: 15,
    fontWeight: "500",
  },
  modalCloseButton: {
    marginTop: 25,
    paddingVertical: 12,
    paddingHorizontal: 30,
    backgroundColor: "#E0E0E0",
    borderRadius: 10,
  },
  modalCloseButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#424242",
  },
  interactionButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
  },
  })
}

export default ProfileScreen
function getTitleFromPoints(_uid: string) {
  throw new Error("Function not implemented.")
}