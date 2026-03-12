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
  const [comments, setComments] = useState<Comment[]>(initialComments)
  const flatListRef = useRef<FlatList>(null)

  // Lấy danh sách bình luận realtime
  useEffect(() => {
    const unsubscribe = firestore()
      .collection("posts")
      .doc(postId)
      .onSnapshot((doc) => {
        const data = doc.data()
        if (Array.isArray(data?.comments)) {
          const updated = data.comments.map((c: any) => ({
            ...c,
            createdAt: c.createdAt?.toDate ? c.createdAt.toDate() : new Date(c.createdAt),
          }))
          setComments(updated)
        }
      })
    return () => unsubscribe()
  }, [postId])

  // Thêm bình luận
  const handleAddComment = async () => {
    const user = auth().currentUser
    if (!user || !commentText.trim()) return

    try {
      const userDoc = await firestore().collection("users").doc(user.uid).get()
      const userData = userDoc.data()

      const userName = user.displayName || userData?.name || "Ẩn danh"
      const userAvatar =
        userData?.avatarURL && userData.avatarURL.startsWith("http")
          ? `${userData.avatarURL}?t=${Date.now()}`
          : `https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=random`

      const newComment: Comment = {
        id: Date.now().toString(),
        userId: user.uid,
        userName,
        content: commentText.trim(),
        createdAt: new Date(),
        userAvatar,
      }

      // Lưu lịch sử
      await addHistory({
        type: "comment",
        title: "Đã bình luận bài viết",
        description: `Bạn đã bình luận: "${commentText}"`,
      })

      // Cập nhật Firestore
      await firestore().collection("posts").doc(postId).update({
        comments: firestore.FieldValue.arrayUnion(newComment),
      })

      setCommentText("")
      flatListRef.current?.scrollToEnd({ animated: true })
    } catch (error) {
      console.error("Lỗi khi thêm bình luận:", error)
      Alert.alert("Lỗi", "Không thể gửi bình luận. Vui lòng thử lại.")
    }
  }

  const formatTimeAgo = (timestamp: any): string => {
    if (!timestamp) return "vừa xong"
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp)
    const now = new Date()
    const diff = (now.getTime() - date.getTime()) / 1000
    if (diff < 60) return "vừa xong"
    if (diff < 3600) return `${Math.floor(diff / 60)} phút trước`
    if (diff < 86400) return `${Math.floor(diff / 3600)} giờ trước`
    return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`
  }

const renderComment = ({ item }: { item: Comment }) => {
  const fallbackAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(item.userName)}&background=random`
  
  // Giữ nguyên link, không nối ?t=Date.now()
  const avatarUri = item.userAvatar && item.userAvatar.startsWith("http")
    ? item.userAvatar
    : fallbackAvatar

  return (
    <View style={styles.commentItem}>
      <Image
        source={{ uri: avatarUri }}
        style={styles.avatar}
        onError={() => {
          console.warn("Avatar bị lỗi:", avatarUri)
        }}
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
      keyboardVerticalOffset={80}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bình luận bài viết</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Bình luận */}
      <FlatList
        ref={flatListRef}
        data={comments}
        renderItem={renderComment}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.commentList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.empty}>Hãy là người đầu tiên bình luận 🔋</Text>
        }
      />

      {/* Input */}
      <View style={styles.inputRow}>
        <TextInput
          placeholder="Viết bình luận..."
          placeholderTextColor="#999"
          value={commentText}
          onChangeText={setCommentText}
          style={[styles.input, { color: "black" }]}
          multiline
        />
        <TouchableOpacity
          style={[styles.sendBtn, !commentText.trim() && { opacity: 0.4 }]}
          onPress={handleAddComment}
          disabled={!commentText.trim()}
        >
          <Ionicons name="send" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  )
}

const green = "#4CAF50"
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fdfdfd" },
  header: {
    backgroundColor: green,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  commentList: { padding: 16, paddingBottom: 80 },
  commentItem: { flexDirection: "row", marginBottom: 12, alignItems: "flex-start" },
  avatar: { width: 38, height: 38, borderRadius: 19, marginRight: 10, backgroundColor: "#ccc" },
  commentBubble: { flex: 1, backgroundColor: "#e8f5e9", borderRadius: 12, padding: 10 },
  commentHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 4 },
  username: { fontWeight: "600", color: "#2e7d32", fontSize: 14 },
  timeAgo: { fontSize: 11, color: "#6b8e6e" },
  content: { fontSize: 14, color: "#444", lineHeight: 20 },
  empty: { textAlign: "center", color: "#999", marginTop: 20, fontSize: 14 },
  inputRow: {
    flexDirection: "row",
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
    alignItems: "center",
  },
  input: { flex: 1, backgroundColor: "#f1f1f1", padding: 12, borderRadius: 25, fontSize: 14, maxHeight: 100 },
  sendBtn: { backgroundColor: green, marginLeft: 8, padding: 12, borderRadius: 25, justifyContent: "center", alignItems: "center" },
})

export default CommentScreen
