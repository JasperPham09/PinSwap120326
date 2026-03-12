  "use client"

  import React, { useEffect, useState } from "react"
  import { View, Text, TouchableOpacity, StyleSheet, Alert, Image, Dimensions } from "react-native"
  import Ionicons from "react-native-vector-icons/Ionicons"
  import firestore from "@react-native-firebase/firestore"
  import auth from "@react-native-firebase/auth"
  import { useNavigation } from "@react-navigation/native"
  import type { NativeStackNavigationProp } from "@react-navigation/native-stack"
  import type { RootStackParamList, Comment } from "../@types/types"
  import { addHistory } from '../services/historyService'

  interface PostItemProps {
    id: string
    userId: string   // 👈 Thêm userId
    name: string
    content: string
    createdAt: any
    likes: number
    likedBy?: string[]
    caption?: string
    comments: Comment[]
    imageURL?: string
  }

  const PostItem: React.FC<PostItemProps> = ({
    id,
    userId,
    name,
    content,
    createdAt,
    // likes = [],
    comments = [],
    caption,
    likedBy = [],
    imageURL,
  }) => {
    const currentUser = auth().currentUser
    const [isLiked, setIsLiked] = useState(likedBy.includes(currentUser?.uid || ""))
    const [likeCount, setLikeCount] = useState(likedBy.length)
    const [showSharePopup, setShowSharePopup] = useState(false)
    const [imageSize, setImageSize] = useState<{ width: number; height: number } | null>(null)
    const screenWidth = Dimensions.get("window").width

    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()

    useEffect(() => {
    if (imageURL) {
      Image.getSize(
        imageURL,
        (width, height) => {
          const scaleFactor = width / (screenWidth - 40) // trừ padding/margin
          const imageHeight = height / scaleFactor
          setImageSize({ width: screenWidth - 40, height: imageHeight })
        },
        (err) => console.warn("❌ Lỗi lấy kích thước ảnh:", err)
      )
    }
  }, [imageURL, screenWidth])

  useEffect(() => {
    const unsubscribe = firestore()
      .collection("posts")
      .doc(id)
      .onSnapshot((doc) => {
        if (doc.exists()) {
          const data = doc.data()
          const likedByData = Array.isArray(data?.likedBy) ? data.likedBy : []
          setLikeCount(likedByData.length)
          setIsLiked(likedByData.includes(currentUser?.uid || ""))
        }
      })

    return () => unsubscribe()
  }, [id, currentUser?.uid])

    const handleLike = async () => {
      if (!currentUser) {
        Alert.alert("Bạn cần đăng nhập để thả tim!")
        return
      }

      const postRef = firestore().collection("posts").doc(id)
      const updatedLikedBy = isLiked
        ? likedBy.filter((uid) => uid !== currentUser.uid)
        : [...likedBy, currentUser.uid]

      setIsLiked(!isLiked)
      setLikeCount(updatedLikedBy.length)
      await postRef.update({ likedBy: updatedLikedBy })

      if (!isLiked) {
        await addHistory({
          type: 'like',
          title: 'Đã thích một bài viết',
          description: 'Bạn đã thích bài viết.',
        })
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

        // Nếu > 7 ngày → hiển thị dd/mm/yy hh:mm
        return `${date.getDate().toString().padStart(2, "0")}/${
          (date.getMonth() + 1).toString().padStart(2, "0")
        }/${date.getFullYear().toString().slice(-2)} ${date
          .getHours()
          .toString()
          .padStart(2, "0")}:${date.getMinutes().toString().padStart(2, "0")}`
      } catch {
        return "Đang cập nhật"
      }
    }

    const openSharePopup = () => setShowSharePopup(true)
    const closeSharePopup = () => setShowSharePopup(false)

    const handleCopyLink = () => {
      closeSharePopup()
      Alert.alert("Chức năng đang được phát triển.")
    }

  return (
    <View style={styles.post}>
      <View style={styles.postHeader}>
        <TouchableOpacity
          onPress={() => {
            if (userId) {
              navigation.navigate("UserProfile", { userId: userId })
            } else {
              Alert.alert("Lỗi", "Bài viết này không có thông tin người đăng.")
            }
          }}
        >
          <Text style={styles.username}>{name || "Ẩn danh"}</Text>
        </TouchableOpacity>
        <Text style={styles.time}>{formatTime(createdAt)}</Text>
      </View>

      <Text style={styles.caption}>{caption || content || ""}</Text>

      {imageURL && imageSize && (
        <View style={styles.imageContainer}>
          <Image source={{ uri: imageURL }} style={[styles.postImage, imageSize]} resizeMode="cover" />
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
            onPress={() =>
              navigation.navigate("CommentScreen", {
                postId: id,
                comments: comments.map((c) => ({
                  id: c.id,
                  userId: c.userId,
                  userName: c.userName,
                  content: c.content,
                  createdAt: c.createdAt,
                })),
              })
            }
          >
            <Ionicons name="chatbubble-outline" size={20} color="#666" />
            <Text style={styles.actionText}>{comments.length}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={openSharePopup}>
            <Ionicons name="share-outline" size={20} color="#666" />
            <Text style={styles.actionText}>Chia sẻ</Text>
          </TouchableOpacity>
        </View>

        {/* Popup Chia sẻ */}
        {showSharePopup && (
          <View style={styles.popupOverlay}>
            <View style={styles.popupContainer}>
              <Text style={styles.popupTitle}>Chia sẻ bài viết</Text>

              <TouchableOpacity style={styles.popupOption} onPress={handleCopyLink}>
                <Ionicons name="copy-outline" size={18} color="#555" />
                <Text style={styles.popupText}>Sao chép liên kết</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.popupOption} onPress={() => Alert.alert("Chức năng đang được phát triển.")}>
                <Ionicons name="logo-facebook" size={18} color="#3b5998" />
                <Text style={styles.popupText}>Chia sẻ Facebook</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.popupOption} onPress={() => Alert.alert("Chức năng đang được phát triển.")}>
                <Ionicons name="arrow-redo" size={18} color="#2e7d32" />
                <Text style={styles.popupText}>Chia sẻ Bạn bè</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.popupOption} onPress={closeSharePopup}>
                <Ionicons name="close-circle-outline" size={18} color="#e74c3c" />
                <Text style={styles.popupText}>Đóng</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    )
  }

  const styles = StyleSheet.create({
    post: {
      backgroundColor: "#fff",
      margin: 10,
      padding: 15,
      borderRadius: 12,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2},
      shadowOpacity: 0.1,
      shadowRadius: 12,
      elevation: 2,
    },
    postHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 8,
    },
    username: {
      fontWeight: "bold",
      fontSize: 16,
      color: "#333",
    },
    time: {
      fontSize: 12,
      color: "#888",
    },
    caption: {
      marginVertical: 10,
      fontSize: 14,
      color: "#444",
      lineHeight: 20,
    },
    imageContainer: {
      marginTop: 10,
      borderRadius: 10,
      overflow: "hidden",
      backgroundColor: "#f0f0f0",
    },
    postImage: {
      width: "100%",
      height: 200,
      borderRadius: 10,
    },
    postActions: {
      flexDirection: "row",
      alignItems: "center",
      borderTopWidth: 1,
      borderTopColor: "#eee",
      paddingTop: 10,
      marginTop: 10,
    },
    actionButton: {
      flexDirection: "row",
      alignItems: "center",
      marginRight: 15,
      backgroundColor: "#f0f0f0",
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 20,
    },
    actionText: {
      marginLeft: 5,
      fontSize: 14,
      color: "#555",
    },
    popupOverlay: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "rgba(0,0,0,0.4)",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 10,
      borderRadius: 12,
    },
    popupContainer: {
      width: "80%",
      backgroundColor: "#fff",
      borderRadius: 10,
      padding: 20,
      alignItems: "center",
      elevation: 5,
    },
    popupTitle: {
      fontSize: 16,
      fontWeight: "bold",
      marginBottom: 15,
    },
    popupOption: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 10,
      width: "100%",
    },
    popupText: {
      marginLeft: 10,
      fontSize: 14,
      color: "#333",
    },
  })

  export default PostItem

