"use client"

import type React from "react"
import { useState, useEffect } from "react"
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Image,
  Alert,
} from "react-native"
import Ionicons from "react-native-vector-icons/Ionicons"
import { useNavigation } from "@react-navigation/native"
import type { NativeStackNavigationProp } from "@react-navigation/native-stack"
import type { RootStackParamList, Comment } from "../@types/types"
import firestore from "@react-native-firebase/firestore"
import Icon from "react-native-vector-icons/MaterialIcons"
import PostItem from "../components/PostItem"
import { auth } from "../services/firebaseConfigApp"
import { User } from '../@types/types'

type Post = {
  likedBy: string[]
  id: string
  userId: string
  name: string
  content: string
  createdAt: any
  comments: Comment[]
  likes: number // ✅ Đã sửa: Thay đổi từ string[] sang number
  caption: string
  users: string
  image?: string
}

const HomeScreen: React.FC = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  const [search] = useState("")
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [userInfo, setUserInfo] = useState<any>({})
  const [, setFollowingUsers] = useState<User[]>([])
  const [activeTab, setActiveTab] = useState<"suggested" | "following">("suggested")

  const fetchPosts = async () => {
    const snapshot = await firestore()
      .collection("posts")
      .orderBy("createdAt", "desc")
      .get()

    const postData = snapshot.docs.map((doc) => {
      const data = doc.data()
      return {
        id: doc.id,
        userId: data.userId ?? "",
        name: data.name ?? "",
        content: data.content ?? "",
        createdAt: data.createdAt ?? null,
        comments: Array.isArray(data.comments) ? data.comments : [],
        likedBy: Array.isArray(data.likedBy) ? data.likedBy : [],
        likes: Array.isArray(data.likedBy) ? data.likedBy.length : 0, // ✅ Đã sửa: Sử dụng likedBy.length để lấy số lượt thích
        caption: data.caption ?? "",
        users: data.users ?? "",
        image: data.image ?? "",
      }
    }) as Post[]

    setPosts(postData)
  }

  const getFollowingUsers = async (uids: string[]) => {
    if (!uids || uids.length === 0) return []
    const usersSnapshot = await firestore()
      .collection("users")
      .where(firestore.FieldPath.documentId(), "in", uids)
      .get()

    return usersSnapshot.docs.map((doc) => {
      const dataWithoutUid = doc.data() as Omit<User, "uid">
      return {
        uid: doc.id,
        ...dataWithoutUid,
      }
    })
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    try {
      await fetchPosts()
    } catch (error) {
      console.error("Lỗi khi làm mới bài viết:", error)
    } finally {
      setRefreshing(false)
    }
  }

  useEffect(() => {
    const fetchUserInfo = async () => {
      const currentUser = auth().currentUser
      if (currentUser) {
        const userDoc = await firestore()
          .collection("users")
          .doc(currentUser.uid)
          .get()
        if (userDoc.exists()) {
          const data = userDoc.data()
          setUserInfo(data)
          // load danh sách user đang follow
          if (data?.following) {
            const users = await getFollowingUsers(data.following)
            setFollowingUsers(users)
          }
        }
      }
    }

    fetchUserInfo()
  }, [])

  useEffect(() => {
    const unsubscribe = firestore()
      .collection("posts")
      .orderBy("createdAt", "desc")
      .onSnapshot((snapshot) => {
        const postData = snapshot.docs.map((doc) => {
          const data = doc.data()
          return {
            id: doc.id,
            userId: data.userId ?? "",
            name: data.name ?? "",
            content: data.content ?? "",
            createdAt: data.createdAt ?? null,
            comments: Array.isArray(data.comments) ? data.comments : [],
            likedBy: Array.isArray(data.likedBy) ? data.likedBy : [],
            likes: Array.isArray(data.likedBy) ? data.likedBy.length : 0, // ✅ Đã sửa: Sử dụng likedBy.length để lấy số lượt thích
            caption: data.caption ?? "",
            users: data.users ?? "",
            image: data.image ?? "",
          }
        }) as Post[]
        setPosts(postData)
        setLoading(false)
      })

    return () => unsubscribe()
  }, [])

  const filteredPosts = posts.filter((post) => {
    const lowerSearch = search.toLowerCase()
    const isMatch =
      (post.caption || "").toLowerCase().includes(lowerSearch) ||
      (post.name || "").toLowerCase().includes(lowerSearch)

    if (activeTab === "following") {
      return isMatch && userInfo?.following?.includes(post.users)
    }

    return isMatch
  })

  const renderHeader = () => (
    <View>
      {/* Header */}
      <View style={styles.headerContainer}>
        <View style={styles.leftIcons}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => navigation.navigate("InboxScreen")}
          >
            <Icon name="mail-outline" size={24} color="white" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => Alert.alert("Thông báo", "Chức năng đang được phát triển.")}
          >
            <Icon name="notifications-none" size={24} color="white" />
          </TouchableOpacity>
        </View>

        <View style={styles.header}>
          <Text style={styles.headerTitle}>
            <Text style={{ color: "white" }}>PIN</Text>
            <Text style={{ color: "#F6E952" }}>SWAP</Text>
          </Text>
          <Text style={styles.headerSubtitle}>Vì Một Hành Tinh Xanh</Text>
        </View>

        <View style={styles.rightIcons}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => navigation.navigate("FriendsScreen")}
          >
            <Icon name="group" size={24} color="white" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => navigation.navigate("SearchScreen")}
          >
            <Icon name="search" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search bar + Chat button cùng hàng */}
      <View style={styles.searchRow}>
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => navigation.navigate("PostScreen")}
        >
          {userInfo?.avatarURL ? (
            <Image source={{ uri: userInfo.avatarURL }} style={styles.avatar} />
          ) : (
            <Ionicons
              name="person-circle"
              size={30}
              color="gray"
              style={styles.avatar}
            />
          )}
          <Text style={styles.searchBarText}>Chia sẻ gì đó...</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.chatButton}
          onPress={() => navigation.navigate("ChatListScreen" as never)}
        >
          <Ionicons
            name="chatbubble-ellipses-outline"
            size={30}
            color="white"
          />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={
            activeTab === "suggested" ? styles.tabActive : styles.tabInactive
          }
          onPress={() => setActiveTab("suggested")}
        >
          <Text
            style={
              activeTab === "suggested"
                ? styles.tabTextActive
                : styles.tabTextInactive
            }
          >
            Gợi ý
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={
            activeTab === "following" ? styles.tabActive : styles.tabInactive
          }
          onPress={() => setActiveTab("following")}
        >
          <Text
            style={
              activeTab === "following"
                ? styles.tabTextActive
                : styles.tabTextInactive
            }
          >
            Đang theo dõi
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )

  return (
    <View style={styles.container}>
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4a6f43" />
          <Text style={styles.loadingText}>Đang tải bài viết...</Text>
        </View>
      ) : (
        <FlatList
          data={filteredPosts}
          keyExtractor={(item) => item.id}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={renderHeader}
          renderItem={({ item }) => (
            <PostItem
              id={item.id}
              name={item.name}
              content={item.content}
              createdAt={item.createdAt}
              likes={item.likes} // ✅ Đã sửa: Truyền props 'likes' đúng kiểu number
              userId={item.userId}
              likedBy={item.likedBy ?? []}
              comments={item.comments}
              caption={item.caption}
              imageURL={item.image} // ✅ Đã sửa: Truyền props 'imageURL'
            />
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="document-text-outline" size={64} color="#ccc" />
              <Text style={styles.emptyText}>Chưa có bài viết nào</Text>
              <Text style={styles.emptySubtext}>Hãy là người đầu tiên chia sẻ!</Text>
            </View>
          }
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4f4e8" },
  headerContainer: {
    flexDirection: "row",
    backgroundColor: "#2E7D32",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  header: { alignItems: "center" },
  headerTitle: { fontSize: 20, fontWeight: "bold" },
  headerSubtitle: { fontSize: 12, color: "white" },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 30,
    elevation: 2,
    flex: 1,
    marginTop: 8,
    marginBottom: 8,
  },
  searchBarText: { color: "#888", marginLeft: 8, fontSize: 15 },
  leftIcons: { flexDirection: "row", gap: 10 },
  rightIcons: { flexDirection: "row", gap: 10 },
  iconButton: { paddingHorizontal: 6 },
  tabs: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "white",
  },
  tabActive: {
    flex: 1,
    padding: 15,
    alignItems: "center",
    borderBottomWidth: 2,
    borderColor: "#2E7D32",
  },
  tabInactive: { flex: 1, padding: 15, alignItems: "center" },
  tabTextActive: {
  fontWeight: "bold",
  color: "#2E7D32",
  fontSize: 16,
},
  tabTextInactive: { color: "gray", fontSize: 16 },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { marginTop: 10, fontSize: 16, color: "#666" },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 100,
  },
  emptyText: { fontSize: 18, color: "#666", marginTop: 16, fontWeight: "600" },
  emptySubtext: { fontSize: 14, color: "#999", marginTop: 8 },
  avatar: { width: 30, height: 30, borderRadius: 15, marginRight: 8 },
  chatsContainer: { backgroundColor: "white", paddingVertical: 10, paddingHorizontal: 10 },
  chatsTitle: { fontSize: 16, fontWeight: "600", marginBottom: 8, color: "#333" },
  chatAvatarWrapper: { alignItems: "center", marginRight: 12, width: 60 },
  chatAvatar: { width: 50, height: 50, borderRadius: 25, marginBottom: 4 },
  chatName: { fontSize: 12, color: "#444", textAlign: "center" },
  emptyChatWrapper: { flexDirection: "row", alignItems: "center", gap: 6, paddingVertical: 6 },
  emptyChatText: { fontSize: 14, color: "#666" },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    marginTop: 1,
  },
  chatButton: {
    backgroundColor: "#4CAF50",
    padding: 7,
    borderRadius: 50,
    marginLeft: 8,
  },
})

export default HomeScreen