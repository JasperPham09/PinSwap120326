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
} from "react-native";
import firestore, { FirebaseFirestoreTypes } from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";
import { useRoute, useNavigation } from "@react-navigation/native";
import Ionicons from "react-native-vector-icons/Ionicons";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../@types/types";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "ChatScreen">;

interface Message {
  id: string;
  text: string;
  senderId: string;
  receiverId: string;
  createdAt: FirebaseFirestoreTypes.Timestamp;
}

const ChatScreen = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<NavigationProp>();
  const { userId } = route.params;
  const currentUser = auth().currentUser;

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [userInfo, setUserInfo] = useState<any>(null);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    // Lấy thông tin người bạn đang chat
    const unsubUser = firestore()
      .collection("users")
      .doc(userId)
      .onSnapshot((doc) => {
        setUserInfo(doc.data());
      });

    // Lấy tin nhắn
    const unsubMessages = firestore()
      .collection("chats")
      .doc(getChatId(currentUser?.uid, userId))
      .collection("messages")
      .orderBy("createdAt", "asc")
      .onSnapshot((snapshot) => {
        const list: Message[] = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...(doc.data() as Omit<Message, "id">),
        }));
        setMessages(list);

        // 🔽 Tự động cuộn xuống tin nhắn mới
        setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
      });

    return () => {
      unsubUser();
      unsubMessages();
    };
  }, [currentUser?.uid, userId]);

  const getChatId = (uid1: string | undefined, uid2: string) => {
    return uid1 && uid2 ? [uid1, uid2].sort().join("_") : "";
  };

  const sendMessage = async () => {
    if (!input.trim() || !currentUser) return;

    await firestore()
      .collection("chats")
      .doc(getChatId(currentUser.uid, userId))
      .collection("messages")
      .add({
        text: input,
        senderId: currentUser.uid,
        receiverId: userId,
        createdAt: firestore.FieldValue.serverTimestamp(),
      });

    setInput("");
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isMine = item.senderId === currentUser?.uid;
    const time = item.createdAt?.toDate().toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    });

    return (
      <View style={[styles.messageRow, isMine ? { justifyContent: "flex-end" } : { justifyContent: "flex-start" }]}>
        {!isMine && (
          <Image
            source={userInfo?.avatarURL ? { uri: userInfo?.avatarURL } : require("../assets/images/avt.png")}
            style={styles.msgAvatar}
          />
        )}
        <View style={[styles.message, isMine ? styles.myMessage : styles.theirMessage]}>
          <Text style={styles.messageText}>{item.text}</Text>
          <Text style={styles.time}>{time}</Text>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Image
          source={userInfo?.avatarURL ? { uri: userInfo?.avatarURL } : require("../assets/images/avt.png")}
          style={styles.avatar}
        />
        <TouchableOpacity onPress={() => navigation.navigate("UserProfile", { userId })}>
          <Text style={styles.username}>{userInfo?.name || "Ẩn danh"}</Text>
        </TouchableOpacity>
      </View>

      {/* Danh sách tin nhắn */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        contentContainerStyle={{ padding: 10 }}
      />

      {/* Ô nhập chat */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Nhập tin nhắn..."
          placeholderTextColor="#999"
          onSubmitEditing={sendMessage} // enter = gửi
        />
        <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
          <Ionicons name="send" size={22} color="#fff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#4CAF50",
    padding: 12,
  },
  avatar: { width: 40, height: 40, borderRadius: 20, marginHorizontal: 8 },
  username: { color: "#fff", fontSize: 16, fontWeight: "bold" },

  messageRow: { flexDirection: "row", marginVertical: 4, alignItems: "flex-end" },
  msgAvatar: { width: 28, height: 28, borderRadius: 14, marginRight: 6 },

  message: {
    padding: 10,
    borderRadius: 12,
    maxWidth: "75%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 2,
  },
  myMessage: {
    backgroundColor: "#DCF8C6",
    alignSelf: "flex-end",
  },
  theirMessage: {
    backgroundColor: "#fff",
    alignSelf: "flex-start",
  },
  messageText: { fontSize: 15 },
  time: { fontSize: 11, color: "#777", marginTop: 4, alignSelf: "flex-end" },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    borderTopWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    padding: 10,
    backgroundColor: "#f1f1f1",
    borderRadius: 20,
    marginRight: 8,
  },
  sendButton: {
    backgroundColor: "#4CAF50",
    padding: 12,
    borderRadius: 20,
  },
});

export default ChatScreen;
