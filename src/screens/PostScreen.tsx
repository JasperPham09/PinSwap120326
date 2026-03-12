"use client"

import React, { useState } from "react"
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Image,
  Platform,
  UIManager,
  LayoutAnimation,
  Dimensions,
  Modal,
  Pressable,
  ScrollView,
} from "react-native"
import { useNavigation } from "@react-navigation/native"
import { launchImageLibrary } from "react-native-image-picker"
import Ionicons from "react-native-vector-icons/Ionicons"
import auth from "@react-native-firebase/auth"
import { uploadPostImageAndSaveUrl } from "../utils/uploadPostImageAndSaveUrl"
import uuid from "react-native-uuid"
import firestore from "@react-native-firebase/firestore"
import { addHistory } from "../services/historyService"

if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true)
}

const screenWidth = Dimensions.get("window").width

const PostScreen: React.FC = () => {
  const navigation = useNavigation()
  const [content, setContent] = useState("")
  const [loading, setLoading] = useState(false)
  const [imageUri, setImageUri] = useState<string | null>(null)
  const [imageSize, setImageSize] = useState<{ width: number; height: number } | null>(null)
  const [modalVisible, setModalVisible] = useState(false)

  const handleSelectImage = async () => {
    const result = await launchImageLibrary({
      mediaType: "photo",
      quality: 0.7,
    })

    if (!result.didCancel && result.assets && result.assets.length > 0) {
      const uri = result.assets[0].uri || null
      setImageUri(uri)

      if (uri) {
        Image.getSize(uri, (width, height) => {
          const scaleFactor = width / (screenWidth - 32)
          const imageHeight = height / scaleFactor
          setImageSize({ width: screenWidth - 32, height: imageHeight })
        })
      }
    }
  }

  const handlePost = async () => {
    if (!content.trim()) {
      Alert.alert("Lỗi", "Vui lòng nhập nội dung bài viết!")
      return
    }

    const currentUser = auth().currentUser
    if (!currentUser) {
      Alert.alert("Lỗi", "Bạn cần đăng nhập để đăng bài!")
      return
    }

    setLoading(true)
    try {
      const postId = uuid.v4() as string
      const postData = {
        id: postId,
        content: content.trim(),
        caption: content.trim(),
        name: currentUser.displayName || "Ẩn danh",
        userId: currentUser.uid,
        image: "",
        likes: [],
        comments: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      let imageURL = ""
      if (imageUri) {
        const uploadedUrl = await uploadPostImageAndSaveUrl(imageUri, postId, postData)
        if (uploadedUrl) imageURL = uploadedUrl
      }

      await addHistory({
        type: "share",
        title: "Đã đăng một bài viết",
        description: `Bạn đã đăng bài viết.`,
      })

      await firestore().collection("posts").doc(postId).set({
        ...postData,
        image: imageURL,
      })

      Alert.alert("✅ Thành công", "Bài viết đã được đăng!", [
        {
          text: "OK",
          onPress: () => {
            setContent("")
            setImageUri(null)
            setImageSize(null)
            navigation.goBack()
          },
        },
      ])
    } catch (error) {
      console.error("❌ Lỗi đăng bài:", error)
      Alert.alert("Lỗi", "Không thể đăng bài viết!")
    } finally {
      setLoading(false)
    }
  }

  const handleGoBack = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
    navigation.goBack()
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chia sẻ bài viết</Text>
        <View style={{ width: 32 }} />
      </View>

      {/* Nội dung */}
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <TextInput
          style={styles.textInput}
          placeholder="🌱 Bạn muốn chia sẻ điều gì vì môi trường?"
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
          maxLength={500}
          placeholderTextColor="#999"
        />

        {imageUri && imageSize && (
          <TouchableOpacity onPress={() => setModalVisible(true)}>
            <Image
              source={{ uri: imageUri }}
              style={[styles.previewImage, imageSize]}
              resizeMode="cover"
            />
          </TouchableOpacity>
        )}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.charCount}>{content.length}/500</Text>
        <View style={styles.footerButtons}>
          <TouchableOpacity onPress={handleSelectImage} style={styles.imageButton}>
            <Ionicons name="image-outline" size={24} color="#2e7d32" />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.postButton, loading && styles.postButtonDisabled]}
            onPress={handlePost}
            disabled={loading || !content.trim()}
          >
            {loading ? <ActivityIndicator color="#fff" size="small" /> : <Text style={styles.postButtonText}>Đăng</Text>}
          </TouchableOpacity>
        </View>
      </View>

      {/* Modal xem ảnh full */}
      <Modal visible={modalVisible} transparent={true}>
        <View style={styles.modalContainer}>
          <Pressable style={styles.closeButton} onPress={() => setModalVisible(false)}>
            <Ionicons name="close-circle" size={36} color="#fff" />
          </Pressable>
          <Image
            source={{ uri: imageUri! }}
            style={styles.fullImage}
            resizeMode="contain"
          />
        </View>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAF7" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: "#2e7d32",
    elevation: 3,
  },
  backButton: { padding: 6 },
  headerTitle: { fontSize: 20, fontWeight: "bold", color: "#fff" },

  textInput: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#cfd8dc",
    minHeight: 160,
    marginTop: 15,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    width: "90%",
    marginLeft: "5%",
  },
  previewImage: {
    marginTop: 12,
    borderRadius: 12,
    marginLeft: "5%",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  footer: {
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    backgroundColor: "#fff",
  },
  charCount: {
    textAlign: "right",
    color: "#666",
    marginBottom: 8,
    fontSize: 14,
  },
  footerButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  imageButton: {
    padding: 10,
    borderRadius: 10,
    backgroundColor: "#E8F5E9",
  },
  postButton: {
    backgroundColor: "#2e7d32",
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 25,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  postButtonDisabled: {
    backgroundColor: "#9e9e9e",
  },
  postButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  closeButton: {
    position: "absolute",
    top: 40,
    right: 20,
    zIndex: 10,
  },
  fullImage: {
    width: "100%",
    height: "80%",
  },
})

export default PostScreen
