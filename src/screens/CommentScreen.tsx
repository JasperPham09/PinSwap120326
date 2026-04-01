/* eslint-disable react-native/no-inline-styles */
// File: src/screens/CommentScreen.tsx
"use client"
import React, { useRef, useState, useEffect } from "react"
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Image,
  Alert,
  Dimensions,
} from "react-native"
import firestore from "@react-native-firebase/firestore"
import auth from "@react-native-firebase/auth"
import Ionicons from "react-native-vector-icons/Ionicons"
import type { NativeStackScreenProps } from "@react-navigation/native-stack"
import { addHistory } from "../services/historyService"
import type { RootStackParamList, Comment } from "../@types/types"

type CommentScreenProps = NativeStackScreenProps<RootStackParamList, "CommentScreen">

const CommentScreen: React.FC<CommentScreenProps> = ({ navigation, route }) => {
  const { postId, comments: initialComments } = route.params
  const [commentText, setCommentText] = useState("")
  const [comments, setComments] = useState<Comment[]>(initialComments || [])
  const flatListRef = useRef<FlatList>(null)

  // Lấy danh sách bình luận realtime
  useEffect(() => {
    const unsubscribe = firestore()
      .collection("posts")
      .doc(postId)
      .onSnapshot((doc) => {
        if (doc.exists()) {
          const data = doc.data()
          if (Array.isArray(data?.comments)) {
            const updated = data.comments.map((c: any) => ({
              ...c,
              // Xử lý chuyển đổi Timestamp của Firestore sang Date object
              createdAt: c.createdAt?.toDate ? c.createdAt.toDate() : new Date(c.createdAt),
            }))
            // Sắp xếp bình luận mới nhất ở dưới cùng
            setComments(updated)
          }
        }
      }, (error) => {
        console.error("Lỗi Snapshot bình luận:", error)
      })
    return () => unsubscribe()
  }, [postId])

  // Thêm bình luận
  const handleAddComment = async () => {
    const user = auth().currentUser
    if (!user || !commentText.trim()) return

    try {
      // Lấy thông tin user hiện tại từ Firestore để có avatar mới nhất
      const userDoc = await firestore().collection("users").doc(user.uid).get()
      const userData = userDoc.data()

      const userName = user.displayName || userData?.name || "Ẩn danh"
      
      // Ưu tiên dùng avatarURL từ Firestore, nếu không có dùng UI-Avatars
      const userAvatar = (userData?.avatarURL && userData.avatarURL.startsWith("http"))
          ? userData.avatarURL
          : `https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=random&size=128`

      const newComment: Comment = {
        id: `${Date.now()}-${user.uid}`, // ID duy nhất hơn
        userId: user.uid,
        userName,
        content: commentText.trim(),
        createdAt: new Date(), // Sẽ được Firestore convert thành Timestamp
        userAvatar,
      }

      // Lưu lịch sử hoạt động
      await addHistory({
        type: "comment",
        title: "Đã bình luận bài viết",
        description: `Bạn đã bình luận: "${commentText}"`,
      })

      // Cập nhật mảng comments trong document Post
      await firestore().collection("posts").doc(postId).update({
        comments: firestore.FieldValue.arrayUnion(newComment),
      })

      setCommentText("")
      // Cuộn xuống cuối sau khi gửi thành công
      setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 500)
    } catch (error) {
      console.error("Lỗi khi thêm bình luận:", error)
      Alert.alert("Lỗi", "Không thể gửi bình luận. Vui lòng thử lại.")
    }
  }

  const formatTimeAgo = (timestamp: any): string => {
    if (!timestamp) return "vừa xong"
    const date = timestamp instanceof Date ? timestamp : new Date(timestamp)
    const now = new Date()
    const diff = (now.getTime() - date.getTime()) / 1000
    
    if (diff < 60) return "vừa xong"
    if (diff < 3600) return `${Math.floor(diff / 60)} phút trước`
    if (diff < 86400) return `${Math.floor(diff / 3600)} giờ trước`
    return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`
  }

  const renderComment = ({ item }: { item: Comment }) => {
    // Logic fallback avatar nếu dữ liệu cũ không có userAvatar
    const fallback = `https://ui-avatars.com/api/?name=${encodeURIComponent(item.userName || "U")}&background=random&size=128`
    const finalAvatarUri = (item.userAvatar && typeof item.userAvatar === 'string' && item.userAvatar.startsWith("http")) 
      ? item.userAvatar 
      : fallback

    return (
      <View style={styles.commentItem}>
        <Image
          source={{ uri: finalAvatarUri }}
          style={styles.avatar}
          resizeMode="cover"
        />
        <View style={styles.commentBubble}>
          <View style={styles.commentHeader}>
            <Text style={styles.username}>{item.userName}</Text>
            <Text style={styles.timeAgo}>{formatTimeAgo(item.createdAt)}</Text>
          </View>
          <Text style={styles.content}>{item.content}</Text>
        </View>
      </View>
    )
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bình luận</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Danh sách bình luận */}
      <FlatList
        ref={flatListRef}
        data={comments}
        renderItem={renderComment}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.commentList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
             <Ionicons name="chatbubbles-outline" size={50} color="#ccc" />
             <Text style={styles.empty}>Hãy là người đầu tiên bình luận 🔋</Text>
          </View>
        }
      />

      {/* Ô nhập liệu */}
      <View style={styles.inputRow}>
        <TextInput
          placeholder="Viết bình luận..."
          placeholderTextColor="#999"
          value={commentText}
          onChangeText={setCommentText}
          style={styles.input}
          multiline
        />
        <TouchableOpacity
          style={[styles.sendBtn, !commentText.trim() && { backgroundColor: '#ccc' }]}
          onPress={handleAddComment}
          disabled={!commentText.trim()}
        >
          <Ionicons name="send" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  )
}

const GREEN_COLOR = "#4CAF50"
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fdfdfd" },
  header: {
    backgroundColor: GREEN_COLOR,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 50 : 14,
    paddingBottom: 14,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  backBtn: { padding: 4 },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  commentList: { padding: 16, paddingBottom: 30 },
  commentItem: { flexDirection: "row", marginBottom: 16, alignItems: "flex-start" },
  avatar: { 
    width: 40, 
    height: 40, 
    borderRadius: 20, 
    marginRight: 10, 
    backgroundColor: "#eee",
    borderWidth: 0.5,
    borderColor: '#ddd',
    overflow: 'hidden' // Quan trọng cho Android
  },
  commentBubble: { 
    flex: 1, 
    backgroundColor: "#f0f2f5", 
    borderRadius: 15, 
    paddingHorizontal: 12, 
    paddingVertical: 8 
  },
  commentHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 2 },
  username: { fontWeight: "bold", color: "#333", fontSize: 13 },
  timeAgo: { fontSize: 10, color: "#888" },
  content: { fontSize: 14, color: "#333", lineHeight: 20 },
  emptyContainer: { alignItems: 'center', marginTop: 50 },
  empty: { textAlign: "center", color: "#999", marginTop: 10, fontSize: 14 },
  inputRow: {
    flexDirection: "row",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
    alignItems: "flex-end", // Hỗ trợ TextInput multiline phát triển lên trên
  },
  input: { 
    flex: 1, 
    backgroundColor: "#f1f1f1", 
    paddingHorizontal: 15, 
    paddingVertical: 8, 
    borderRadius: 20, 
    fontSize: 14, 
    maxHeight: 100,
    color: "#000" 
  },
  sendBtn: { 
    backgroundColor: GREEN_COLOR, 
    marginLeft: 8, 
    width: 40, 
    height: 40, 
    borderRadius: 20, 
    justifyContent: "center", 
    alignItems: "center" 
  },
})

export default CommentScreen;