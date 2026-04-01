import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from "react-native";
import firestore, { FirebaseFirestoreTypes } from "@react-native-firebase/firestore";
import storage from "@react-native-firebase/storage";
import auth from "@react-native-firebase/auth";
import { useRoute, useNavigation } from "@react-navigation/native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { launchImageLibrary } from "react-native-image-picker";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../@types/types";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "ChatScreen">;

interface Message {
  id: string;
  text?: string;
  image?: string; // Đường dẫn ảnh
  senderId: string;
  receiverId: string;
  createdAt: FirebaseFirestoreTypes.Timestamp | null;
}

const ChatScreen = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<NavigationProp>();
  const { userId } = route.params;
  const currentUser = auth().currentUser;

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [userInfo, setUserInfo] = useState<any>(null);
  const [sendingImage, setSendingImage] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const chatId = currentUser?.uid && userId ? [currentUser.uid, userId].sort().join("_") : "";

  useEffect(() => {
    if (!chatId) return;

    const unsubUser = firestore().collection("users").doc(userId).onSnapshot(doc => setUserInfo(doc.data()));

    const unsubMessages = firestore()
      .collection("chats")
      .doc(chatId)
      .collection("messages")
      .orderBy("createdAt", "asc")
      .onSnapshot((snapshot) => {
        if (!snapshot) return;
        const list: Message[] = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...(doc.data() as Omit<Message, "id">),
        }));
        setMessages(list);
      });

    return () => {
      unsubUser();
      unsubMessages();
    };
  }, [chatId, userId]);

  const sendMessage = async (text?: string, imageUrl?: string) => {
    if ((!text?.trim() && !imageUrl) || !currentUser || !chatId) return;

    try {
      await firestore()
        .collection("chats")
        .doc(chatId)
        .collection("messages")
        .add({
          text: text || null,
          image: imageUrl || null,
          senderId: currentUser.uid,
          receiverId: userId,
          createdAt: firestore.FieldValue.serverTimestamp(),
        });
      
      // Cập nhật tin nhắn cuối cùng cho ChatList (Optional)
      await firestore().collection("chats").doc(chatId).set({
        lastMessage: imageUrl ? "[Hình ảnh]" : text,
        updatedAt: firestore.FieldValue.serverTimestamp(),
        users: [currentUser.uid, userId]
      }, { merge: true });

      setInput("");
    } catch (error) {
      console.error("Lỗi gửi tin nhắn:", error);
    }
  };

  const handlePickImage = async () => {
    const result = await launchImageLibrary({ mediaType: 'photo', quality: 0.8 });
    
    if (result.didCancel || !result.assets || !result.assets[0].uri) return;

    const sourceUri = result.assets[0].uri;
    const fileName = `chat/${chatId}/${Date.now()}.jpg`;

    try {
      setSendingImage(true);
      const reference = storage().ref(fileName);
      await reference.putFile(sourceUri);
      const url = await reference.getDownloadURL();
      
      await sendMessage(undefined, url);
    } catch (error) {
      Alert.alert("Lỗi", "Không thể tải ảnh lên!");
    } finally {
      setSendingImage(false);
    }
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isMine = item.senderId === currentUser?.uid;
    const displayDate = item.createdAt ? item.createdAt.toDate() : new Date();
    const time = displayDate.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });

    return (
      <View style={[styles.messageRow, isMine ? { justifyContent: "flex-end" } : { justifyContent: "flex-start" }]}>
        {!isMine && (
          <Image
            source={userInfo?.avatar ? { uri: userInfo?.avatar } : require("../assets/images/avt.png")}
            style={styles.msgAvatar}
          />
        )}
        <View style={[
          styles.message, 
          isMine ? styles.myMessage : styles.theirMessage,
          item.image ? { padding: 4, borderRadius: 12 } : {}
        ]}>
          {item.image && (
            <Image source={{ uri: item.image }} style={styles.messageImage} resizeMode="cover" />
          )}
          {item.text && (
            <Text style={[styles.messageText, isMine ? { color: '#fff' } : { color: '#333' }]}>
              {item.text}
            </Text>
          )}
          <Text style={[styles.time, isMine ? { color: '#eee' } : { color: '#999' }]}>{time}</Text>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined} keyboardVerticalOffset={90}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Image
          source={userInfo?.avatar ? { uri: userInfo?.avatar } : require("../assets/images/avt.png")}
          style={styles.avatar}
        />
        <View style={{ flex: 1 }}>
          <Text style={styles.username} numberOfLines={1}>{userInfo?.name || "Đang tải..."}</Text>
          <Text style={styles.onlineStatus}>Đang hoạt động</Text>
        </View>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        contentContainerStyle={{ padding: 15 }}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
      />

      {sendingImage && <ActivityIndicator color="#4CAF50" style={{ marginBottom: 10 }} />}

      <View style={styles.inputContainer}>
        <TouchableOpacity onPress={handlePickImage} style={styles.iconBtn}>
          <Ionicons name="image" size={26} color="#4CAF50" />
        </TouchableOpacity>
        
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Nhập tin nhắn..."
          placeholderTextColor="#999"
          multiline
        />
        
        <TouchableOpacity onPress={() => sendMessage(input)} style={styles.sendButton}>
          <Ionicons name="send" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#4CAF50",
    paddingTop: Platform.OS === 'ios' ? 50 : 15,
    paddingBottom: 15,
    paddingHorizontal: 10,
  },
  backBtn: { padding: 5 },
  avatar: { width: 40, height: 40, borderRadius: 20, marginHorizontal: 10 },
  username: { color: "#fff", fontSize: 17, fontWeight: "bold" },
  onlineStatus: { color: "#e0e0e0", fontSize: 12 },

  messageRow: { flexDirection: "row", marginVertical: 6, alignItems: "flex-end" },
  msgAvatar: { width: 30, height: 30, borderRadius: 15, marginRight: 8, marginBottom: 2 },

  message: {
    padding: 12,
    borderRadius: 20,
    maxWidth: "75%",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
  },
  myMessage: { backgroundColor: "#4CAF50", alignSelf: "flex-end", borderBottomRightRadius: 4 },
  theirMessage: { backgroundColor: "#f0f0f0", alignSelf: "flex-start", borderBottomLeftRadius: 4 },
  
  messageText: { fontSize: 16, lineHeight: 22 },
  messageImage: { width: 200, height: 200, borderRadius: 10, marginBottom: 5 },
  time: { fontSize: 10, marginTop: 4, alignSelf: "flex-end" },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
    paddingBottom: Platform.OS === 'ios' ? 25 : 8,
  },
  iconBtn: { padding: 8 },
  input: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    borderRadius: 22,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginHorizontal: 5,
    fontSize: 16,
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: "#4CAF50",
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default ChatScreen;