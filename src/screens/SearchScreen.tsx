"use client";

import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from "react-native";
import firestore from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

interface Post {
  id: string;
  name: string;
  content: string;
  caption?: string;
  image?: string;
  createdAt: any;
  likedBy?: string[];
  comments: any[];
}

const SearchScreen = () => {
  const [searchText, setSearchText] = useState("");
  const [results, setResults] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  // If you have a navigation param list, import it and use: useNavigation<YourStackParamList>()
  // For now, use 'any' to bypass the type error:
  const navigation = useNavigation<any>();
  const currentUser = auth().currentUser;

  // 🔍 Realtime search khi gõ
  useEffect(() => {
    if (!searchText.trim()) {
      setResults([]);
      return;
    }

    const fetchPosts = async () => {
      setLoading(true);
      try {
        // 👉 Firestore không hỗ trợ full-text search phức tạp,
        // nên ta vẫn lấy allPosts nhưng lọc ở client.
        // Có thể kết hợp với Algolia/Elastic nếu muốn tối ưu hơn.
        const snapshot = await firestore()
          .collection("posts")
          .orderBy("createdAt", "desc")
          .limit(30) // tránh tải quá nhiều
          .get();

        const allPosts = snapshot.docs.map(
          (doc) => ({ id: doc.id, ...doc.data() } as Post)
        );

        const keyword = searchText.toLowerCase();
        const filtered = allPosts.filter(
          (post) =>
            post.name?.toLowerCase().includes(keyword) ||
            post.caption?.toLowerCase().includes(keyword) ||
            post.content?.toLowerCase().includes(keyword)
        );

        setResults(filtered);
      } catch (error) {
        console.error("❌ Lỗi khi tìm kiếm:", error);
      } finally {
        setLoading(false);
      }
    };

    const timeout = setTimeout(fetchPosts, 500); // debounce 0.5s
    return () => clearTimeout(timeout);
  }, [searchText]);

  const formatTime = (timestamp: any) => {
    if (!timestamp) return "Không rõ";
    const date = timestamp.toDate();
    const now = new Date();
    const diffMins = Math.floor((now.getTime() - date.getTime()) / 60000);
    if (diffMins < 1) return "Vừa xong";
    if (diffMins < 60) return `${diffMins} phút trước`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)} giờ trước`;
    return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
  };

  // ❤️ Like/Unlike
  const toggleLike = async (postId: string, likedBy: string[] = []) => {
    if (!currentUser) return;
    const userId = currentUser.uid;
    const postRef = firestore().collection("posts").doc(postId);

    if (likedBy.includes(userId)) {
      await postRef.update({
        likedBy: firestore.FieldValue.arrayRemove(userId),
      });
    } else {
      await postRef.update({
        likedBy: firestore.FieldValue.arrayUnion(userId),
      });
    }

    // update local state
    setResults((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              likedBy: likedBy.includes(userId)
                ? likedBy.filter((id) => id !== userId)
                : [...likedBy, userId],
            }
          : p
      )
    );
  };

  const renderItem = ({ item }: { item: Post }) => {
    const isLiked = currentUser && item.likedBy?.includes(currentUser.uid);

    return (
      <View style={styles.post}>
        <View style={styles.postHeader}>
          <Text style={styles.username}>{item.name || "Ẩn danh"}</Text>
          <Text style={styles.time}>{formatTime(item.createdAt)}</Text>
        </View>
        {!!item.caption && (
          <Text style={styles.caption}>
            {/* highlight keyword */}
            {item.caption.split(new RegExp(`(${searchText})`, "gi")).map((part, i) =>
              part.toLowerCase() === searchText.toLowerCase() ? (
                <Text key={i} style={{ backgroundColor: "yellow" }}>
                  {part}
                </Text>
              ) : (
                part
              )
            )}
          </Text>
        )}
        {!!item.image && (
          <Image source={{ uri: item.image }} style={styles.image} />
        )}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => toggleLike(item.id, item.likedBy || [])}
          >
            <Ionicons
              name={isLiked ? "heart" : "heart-outline"}
              size={18}
              color={isLiked ? "#e74c3c" : "#555"}
            />
            <Text style={styles.actionText}>{item.likedBy?.length || 0}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() =>
              navigation.navigate("CommentScreen", { postId: item.id, comments: item.comments })
            }
          >
            <Ionicons name="chatbubble-outline" size={18} color="#555" />
            <Text style={styles.actionText}>{item.comments?.length || 0}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.screenBackground}>
      {/* 🔙 Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Tìm kiếm bài viết</Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Nội dung */}
      <View style={styles.container}>
        <View style={styles.searchBox}>
          <TextInput
            placeholder="Nhập từ khóa..."
            placeholderTextColor="#999"
            value={searchText}
            onChangeText={setSearchText}
            style={styles.input}
          />
          <Ionicons name="search" size={24} color="#333" />
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#4CAF50" style={{ marginTop: 20 }} />
        ) : (
          <FlatList
            data={results}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            ListEmptyComponent={
              <Text style={{ textAlign: "center", marginTop: 20 }}>
                Không tìm thấy bài viết nào.
              </Text>
            }
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screenBackground: {
    flex: 1,
    backgroundColor: "#E8F5E9",
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  header: {
    height: 70,
    backgroundColor: "#2e7d32",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 10,
    borderBottomWidth: 1,
    borderColor: "#c8e6c9",
  },
  headerTitle: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "bold",
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    marginTop: 16,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    padding: 10,
    fontSize: 16,
  },
  post: {
    marginTop: 16,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  postHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  username: {
    fontWeight: "bold",
    fontSize: 15,
  },
  time: {
    fontSize: 12,
    color: "#777",
  },
  caption: {
    marginVertical: 8,
    fontSize: 14,
    color: "#333",
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 10,
  },
  actions: {
    flexDirection: "row",
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingTop: 8,
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 16,
  },
  actionText: {
    marginLeft: 4,
    fontSize: 13,
    color: "#444",
  },
  headerSpacer: {
    width: 24,
  },
});

export default SearchScreen;
