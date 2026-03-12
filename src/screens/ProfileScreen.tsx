"use client"

import type React from "react"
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
  const [currentUser, setCurrentUser] = useState<any>(null); // Firebase Auth User
  const [posts, setPosts] = useState<Post[]>([]);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null); // Sử dụng state riêng cho avatarUrl để dễ quản lý
  const [refreshing, setRefreshing] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false); // State for modal visibility
  const [, setUserData] = useState<any>(null);
  const [userRank, setUserRank] = useState<number | null>(null);

  // Fetch current user and user profile/posts on component mount
  useEffect(() => {
    const unsubscribeAuth = auth().onAuthStateChanged(async (authUser) => {
      setCurrentUser(authUser);
      if (authUser) {
        // Cập nhật maxPoints + title nếu cần và lấy dữ liệu mới
        const updatedUserData = await updateMaxPointsAndTitleIfNeeded(authUser.uid);
        if (updatedUserData) {
          setUser(updatedUserData as any); // Cập nhật state để UI hiển thị ngay
          setAvatarUrl(updatedUserData.avatar || null); // Cập nhật avatarUrl từ dữ liệu mới
        }
        fetchUserPosts(authUser.uid);
        fetchUserAndRank(); // cập nhật xếp hạng
      } else {
        setUser(null);
        setAvatarUrl(null); // Reset avatarUrl khi không có user
        setPosts([]); // Xóa posts cũ khi đăng xuất
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  // Use useFocusEffect to refetch data when screen comes into focus (e.g., after navigating back from EditProfile)
  useFocusEffect(
    useCallback(() => {
      if (currentUser) {
        fetchUserProfile(currentUser.uid);
        fetchUserPosts(currentUser.uid); // Refetch posts to ensure latest likes/comments
        fetchUserAndRank(); // Refetch rank when screen comes into focus
      }
    }, [currentUser]),
  );

  const fetchUserProfile = async (uid: string) => {
    try {
      setLoading(true); // Đặt loading ở đây để hiển thị khi fetch profile
      const userDoc = await db.collection("users").doc(uid).get();
      if (userDoc.exists()) {
        const userData = userDoc.data() as UserProfile;
        setUser(userData);
        setAvatarUrl(userData.avatar || null); // Cập nhật state avatarUrl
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
      const userId = auth().currentUser?.uid
      if (!userId) return

      const userDoc = await firestore().collection("users").doc(userId).get()
      const currentUserData = userDoc.data()
      if (!currentUserData) return
      setUserData(currentUserData)

      const snapshot = await firestore().collection("users").orderBy("maxPoints", "desc").get()
      const rank = snapshot.docs.findIndex((doc) => doc.id === userId) + 1
      setUserRank(rank)
    } catch (err) {
      console.error("❌ Lỗi khi lấy thứ hạng:", err)
    }
  }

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

  // ✅ Cập nhật UI ngay lập tức
  setPosts((prevPosts) =>
    prevPosts.map((post) =>
      post.id === postId
        ? {
            ...post,
            likedBy: likedBy.includes(userId)
              ? likedBy.filter((id) => id !== userId) // Unlike
              : [...likedBy, userId], // Like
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

  // const handleChangeAvatar = async () => {
  //   setShowSettingsModal(false)
  //   launchImageLibrary(
  //     {
  //       mediaType: "photo",
  //       includeBase64: false,
  //       quality: 1,
  //       maxHeight: 500,
  //       maxWidth: 500,
  //     },
  //     async (response) => {
  //       if (response.didCancel || !response.assets || response.errorCode) {
  //         if (response.errorMessage) Alert.alert("Lỗi", response.errorMessage)
  //         return
  //       }
  //       const uri = response.assets[0].uri
  //       if (!uri) {
  //         Alert.alert("Lỗi", "Không thể lấy đường dẫn ảnh")
  //         return
  //       }
  //       const fileExt = uri.split(".").pop()
  //       const fileName = `${currentUser?.uid}-${uuid.v4()}.${fileExt}`
  //       const res = await fetch(uri)
  //       const blob = await res.blob()
  //       const { error } = await supabase.storage.from("avatars").upload(fileName, blob, { upsert: true })
  //       if (!error) {
  //         const { data } = supabase.storage.from("avatars").getPublicUrl(fileName)
  //         const publicUrl = data.publicUrl
  //         setAvatarUrl(publicUrl)
  //         await db.collection("users").doc(currentUser.uid).update({ avatar: publicUrl })
  //         Alert.alert("Thành công", "Ảnh đại diện đã được cập nhật!")
  //       } else {
  //         Alert.alert("Lỗi", error.message)
  //       }
  //     },
  //   )
  // }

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
              // Sử dụng avatarUrl từ state, nếu không có thì dùng ảnh mặc định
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
            // resizeMode="contain" được set trong styles.postImage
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
          <View style={styles.statsRow}>
            <Text style={styles.statItem}>Điểm Cao Nhất: {user?.maxPoints ?? 0}</Text>
            <Text style={styles.statItem}>Điểm: {user?.points ?? 0}</Text>
            <Text style={styles.statItem}>Theo dõi: {user?.followers?.length ?? 0}</Text>
            <Text style={styles.statItem}>Xếp hạng: {userRank ?? "N/A"}</Text>
          </View>
        </View>
        <TouchableOpacity onPress={handleOpenSettings} style={styles.settingsIcon}>
          <Ionicons name="settings-outline" size={24} color="white" />
        </TouchableOpacity>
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
      </View>
      <View style={styles.postsSectionHeader}>
        <Text style={styles.postsSectionTitle}>Bài viết của bạn</Text>
      </View>
      {posts.length > 0 ? (
        <FlatList
          data={posts}
          renderItem={renderPostItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false} // Quan trọng: Tắt cuộn của FlatList để ScrollView chính quản lý
        />
      ) : (
        <Text style={styles.noPostsText}>Chưa có bài viết nào.</Text>
      )}
      {/* Settings Modal */}
      <Modal
        animationType="fade" // Smooth fade in/out
        transparent={true}
        visible={showSettingsModal}
        onRequestClose={() => setShowSettingsModal(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowSettingsModal(false)} // Close modal when touching overlay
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5E6", // Nền tổng thể sáng hơn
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
    backgroundColor: "#2e7d32", // Màu xanh lá cây đậm
    paddingTop: 40, // Để tránh notch bar
    paddingHorizontal: 20,
    paddingBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    borderBottomLeftRadius: 30, // Bo tròn góc dưới
    borderBottomRightRadius: 30,
    elevation: 5, // Đổ bóng cho header
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  avatarContainer: {
    position: "relative",
    marginRight: 15,
    marginTop: -50, // Đẩy avatar lên để chồng lên header
  },
  avatar: {
    width: 90, // Kích thước avatar lớn hơn một chút
    height: 90,
    borderRadius: 45, // Đảm bảo hình tròn
    borderWidth: 3, // Viền dày hơn
    borderColor: "#fff", // Viền trắng
  },
  avatar2: {
    width: 100, // Kích thước avatar lớn hơn một chút
    height: 100,
    borderRadius: 45, // Đảm bảo hình tròn
    borderColor: "#fff", // Viền trắng
  },
  editAvatarIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#2e7d32", // Nút chỉnh sửa màu xanh đậm
    borderRadius: 15, // Hình tròn nhỏ
    padding: 6,
    borderWidth: 2, // Thêm viền
    borderColor: "#fff", // Viền trắng cho nút camera
  },
  infoContainer: {
    flex: 1,
    alignItems: "flex-start", // Căn trái thông tin
    marginLeft: 10,
    marginTop: -20, // Đẩy lên một chút để căn chỉnh với avatar
    paddingRight: 20, // Để tránh chồng lên icon cài đặt
    justifyContent: "center",
    flexDirection: "column",
    flexWrap: "wrap", // Cho phép xuống dòng nếu không đủ chỗ
  },
  settingsIcon: {
    padding: 8, // Vùng chạm lớn hơn
    backgroundColor: "#244a1eff", // Màu nền xanh đậm
    borderRadius: 20, // Hình tròn
    elevation: 3, // Đổ bóng nhẹ
    shadowColor: "#000",
    marginTop: -70, // Đẩy lên một chút để căn chỉnh với header
  },
  title: {
    fontSize: 20,
    color: "#DCE775", // Màu vàng xanh nhẹ
    fontWeight: "600",
    marginBottom: 4,
    alignItems: "center",
  },
  usernameBig: {
    fontSize: 24, // Tên lớn hơn
    fontWeight: "bold",
    color: "#ffffffff",
    marginBottom: 4,
  },
  role: {
    color: "#CFD8DC", // Màu xám xanh nhạt
    fontWeight: "500",
    fontSize: 13,
    marginBottom: 6,
  },
  bioText: {
    color: "#E0E0E0", // Màu trắng xám
    fontSize: 13,
    fontStyle: "italic",
    marginBottom: 8,
  },
  statsRow: {
    flexDirection: "row",
    marginTop: 8,
    gap: 15, // Dùng gap nếu React Native hỗ trợ hoặc paddingHorizontal
    justifyContent: "space-between",
    width: "100%", // Để phân bổ đều các mục
    paddingRight: 20, // Để không tràn ra ngoài icon cài đặt
  },
  statItem: {
    color: "#fff",
    fontSize: 10.25,
    fontWeight: "500",
    marginHorizontal: 125, // Khoảng cách giữa các mục stat
    marginVertical: 2, // Khoảng cách dọc
    marginLeft: -120, // Đẩy sang trái một chút để cân đối với icon cài đặt
  },
  navMenu: {
    backgroundColor: "#e2f8e4ff", // Nền menu xanh lá cây nhạt hơn
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 15, // Tăng padding
    marginHorizontal: 15, // Thêm margin để menu nổi bật
    borderRadius: 15, // Bo tròn menu
    marginTop: 15, // Điều chỉnh lại marginTop nếu avatar có marginTop âm
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  navItem: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1, // Đảm bảo các mục chiếm không gian đều
    paddingVertical: 5,
  },
  navText: {
    marginTop: 6, // Tăng khoảng cách
    fontSize: 11, // Kích thước nhỏ hơn một chút
    color: "#388E3C", // Màu xanh lá cây đậm
    fontWeight: "600",
    textAlign: "center",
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
    marginBottom: 15, // Khoảng cách giữa các post
    borderRadius: 15, // Bo tròn card post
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
    backgroundColor: "#FFEBEE", // Nền đỏ nhạt
  },
  caption: {
    marginTop: 10,
    fontSize: 14,
    color: "#424242",
    lineHeight: 20,
  },
  postImage: {
    width: "100%",
    aspectRatio: 1, // giữ đúng tỷ lệ (ảnh vuông). 
    borderRadius: 10,
    marginTop: 12,
    // resizeMode: "contain", // giữ nguyên tỷ lệ ảnh, không crop
    backgroundColor: "#f9f9f9", // nền nhạt nếu ảnh không lấp đầy
  },
  iconRow: {
    flexDirection: "row",
    marginTop: 15,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#F5F5F5", // Đường kẻ nhẹ
    paddingTop: 10,
  },
  iconText: {
    marginLeft: 5,
    fontSize: 13,
    color: "#616161",
    fontWeight: "500",
  },
  iconSpacing: {
    marginLeft: 20, // Tăng khoảng cách giữa icon tim và comment
  },
  noPostsText: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 15,
    color: "#757575",
    fontStyle: "italic",
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)", // Nền tối trong suốt
    justifyContent: "flex-end", // Kéo modal xuống dưới cùng
  },
  settingsModalContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20, // Bo góc trên
    borderTopRightRadius: 20,
    padding: 25,
    paddingBottom: 40, // Tăng padding dưới để có không gian
    alignItems: "center",
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -3 }, // Shadow hướng lên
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
    borderBottomColor: "#F5F5F5", // Đường kẻ nhẹ giữa các option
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
    backgroundColor: "#E0E0E0", // Màu xám cho nút hủy
    borderRadius: 10,
  },
  modalCloseButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#424242",
  },
  interactionButton: {
    // Style for like/comment button
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
  },
})

export default ProfileScreen
function getTitleFromPoints(_uid: string) {
  throw new Error("Function not implemented.")
}

