"use client"

import React, { useEffect, useState, useMemo } from "react"
import { View, Text, TouchableOpacity, StyleSheet, Alert, Image, Dimensions, Modal, TouchableWithoutFeedback } from "react-native"
import Ionicons from "react-native-vector-icons/Ionicons"
// Chỉnh sửa import để dùng instance chuẩn
import { firebase } from "@react-native-firebase/firestore"
import auth from "@react-native-firebase/auth"
import { useNavigation } from "@react-navigation/native"
import type { NativeStackNavigationProp } from "@react-navigation/native-stack"
import type { RootStackParamList, Comment } from "../@types/types"
import { addHistory } from '../services/historyService'

interface PostItemProps {
  id: string
  userId: string
  name: string
  content: string
  createdAt: any
  likes: number
  likedBy?: string[]
  caption?: string
  comments: Comment[]
  imageURL?: string
}

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const PostItem: React.FC<PostItemProps> = ({
  id,
  userId,
  name,
  content,
  createdAt,
  comments = [],
  caption,
  likedBy = [],
  imageURL,
}) => {
  // Sử dụng instance để tránh Deprecation Warning
  const db = useMemo(() => firebase.app().firestore(), []);
  const currentUser = auth().currentUser;
  
  const [isLiked, setIsLiked] = useState(likedBy.includes(currentUser?.uid || ""))
  const [likeCount, setLikeCount] = useState(likedBy.length)
  const [showSharePopup, setShowSharePopup] = useState(false)
  const [imageSize, setImageSize] = useState<{ width: number; height: number } | null>(null)

  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()

  // 1. Xử lý kích thước ảnh
  useEffect(() => {
    if (imageURL) {
      Image.getSize(
        imageURL,
        (width, height) => {
          const containerWidth = SCREEN_WIDTH - 40;
          const scaleFactor = width / containerWidth;
          const imageHeight = height / scaleFactor;
          setImageSize({ width: containerWidth, height: imageHeight });
        },
        (err) => console.warn("❌ Lỗi lấy kích thước ảnh:", err)
      )
    }
  }, [imageURL]);

  // 2. Lắng nghe thay đổi Like (Sửa cú pháp firestore)
  useEffect(() => {
    const unsubscribe = db
      .collection("posts")
      .doc(id)
      .onSnapshot((doc) => {
        if (doc.exists()) {
          const data = doc.data()
          const likedByData = Array.isArray(data?.likedBy) ? data.likedBy : []
          setLikeCount(likedByData.length)
          setIsLiked(likedByData.includes(currentUser?.uid || ""))
        }
      }, (err) => console.log("🔥 Lỗi Snapshot:", err));

    return () => unsubscribe();
  }, [id, currentUser?.uid, db]);

  // 3. Xử lý Like (Sửa cú pháp firestore)
  const handleLike = async () => {
    if (!currentUser) {
      Alert.alert("Bạn cần đăng nhập để thả tim!")
      return
    }

    const postRef = db.collection("posts").doc(id)
    
    try {
      // Dùng FieldValue để tối ưu hơn là fetch rồi upload lại mảng
      if (isLiked) {
        await postRef.update({
          likedBy: firebase.firestore.FieldValue.arrayRemove(currentUser.uid)
        });
      } else {
        await postRef.update({
          likedBy: firebase.firestore.FieldValue.arrayUnion(currentUser.uid)
        });
        await addHistory({
          type: 'like',
          title: 'Đã thích một bài viết',
          description: `Bạn đã thích bài viết của ${name}.`,
        });
      }
    } catch (error) {
      console.error("Lỗi khi like:", error);
    }
  }

  const formatTime = (timestamp: any) => {
    if (!timestamp) return "Đang cập nhật"
    try {
      const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp)
      const now = new Date()
      const diffMs = now.getTime() - date.getTime()
      const diffMin = Math.floor(diffMs / 60000)
      const diffHour = Math.floor(diffMin / 60)
      const diffDay = Math.floor(diffHour / 24)

      if (diffMin < 1) return "Vừa xong"
      if (diffMin < 60) return `${diffMin} phút trước`
      if (diffHour < 24) return `${diffHour} giờ trước`
      if (diffDay < 7) return `${diffDay} ngày trước`

      return `${date.getDate().toString().padStart(2, "0")}/${(date.getMonth() + 1).toString().padStart(2, "0")}/${date.getFullYear().toString().slice(-2)}`;
    } catch {
      return "Đang cập nhật"
    }
  }

  return (
    <View style={styles.post}>
      <View style={styles.postHeader}>
        <TouchableOpacity
          onPress={() => userId ? navigation.navigate("UserProfile", { userId }) : Alert.alert("Lỗi", "Không tìm thấy user.")}
        >
          <Text style={styles.username}>{name || "Ẩn danh"}</Text>
        </TouchableOpacity>
        <Text style={styles.time}>{formatTime(createdAt)}</Text>
      </View>

      <Text style={styles.caption}>{caption || content || ""}</Text>

      {imageURL && imageSize && (
        <View style={styles.imageContainer}>
          <Image source={{ uri: imageURL }} style={imageSize} resizeMode="cover" />
        </View>
      )}

      <View style={styles.postActions}>
        <TouchableOpacity style={styles.actionButton} onPress={handleLike}>
          <Ionicons
            name={isLiked ? "heart" : "heart-outline"}
            size={20}
            color={isLiked ? "#e74c3c" : "#666"}
          />
          <Text style={styles.actionText}>{likeCount}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate("CommentScreen", { postId: id, comments })}
        >
          <Ionicons name="chatbubble-outline" size={20} color="#666" />
          <Text style={styles.actionText}>{comments.length}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={() => setShowSharePopup(true)}>
          <Ionicons name="share-outline" size={20} color="#666" />
          <Text style={styles.actionText}>Chia sẻ</Text>
        </TouchableOpacity>
      </View>

      {/* Share Popup - Đã tối ưu logic đóng */}
      <Modal visible={showSharePopup} transparent animationType="fade" onRequestClose={() => setShowSharePopup(false)}>
        <TouchableWithoutFeedback onPress={() => setShowSharePopup(false)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>Chia sẻ bài viết</Text>
                
                <TouchableOpacity style={styles.modalOption} onPress={() => { setShowSharePopup(false); Alert.alert("Đã sao chép!"); }}>
                  <Ionicons name="copy-outline" size={20} color="#555" />
                  <Text style={styles.modalText}>Sao chép liên kết</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.modalOption} onPress={() => setShowSharePopup(false)}>
                  <Ionicons name="close-circle-outline" size={20} color="#e74c3c" />
                  <Text style={[styles.modalText, { color: '#e74c3c' }]}>Đóng</Text>
                </TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  post: { backgroundColor: "#fff", margin: 10, padding: 15, borderRadius: 12, elevation: 3 },
  postHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  username: { fontWeight: "bold", fontSize: 16, color: "#333" },
  time: { fontSize: 12, color: "#888" },
  caption: { marginVertical: 10, fontSize: 14, color: "#444", lineHeight: 20 },
  imageContainer: { marginTop: 10, borderRadius: 10, overflow: "hidden" },
  postActions: { flexDirection: "row", borderTopWidth: 1, borderTopColor: "#eee", paddingTop: 10, marginTop: 10 },
  actionButton: { flexDirection: "row", alignItems: "center", marginRight: 15, backgroundColor: "#f5f5f5", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  actionText: { marginLeft: 5, fontSize: 13, color: "#666" },
  // Modal Styles
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '80%', backgroundColor: '#fff', borderRadius: 15, padding: 20 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  modalOption: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  modalText: { marginLeft: 15, fontSize: 15 }
})

export default PostItem;