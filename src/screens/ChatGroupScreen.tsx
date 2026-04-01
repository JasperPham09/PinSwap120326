import React, { useState, useEffect } from "react";
import { 
  View, Text, StyleSheet, FlatList, TextInput, 
  TouchableOpacity, KeyboardAvoidingView, Platform 
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import Ionicons from "react-native-vector-icons/Ionicons";

const ChatGroupScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { groupId, groupName } = route.params as { groupId: string, groupName: string };
  
  const [messages, setMessages] = useState([
    { id: "1", text: "Chào mọi người, sáng mai 8h tập trung tại công viên nhé!", sender: "Trưởng nhóm", time: "08:30", isMe: false },
    { id: "2", text: "Ok ạ, mình sẽ mang theo túi đựng pin cũ.", sender: "Tôi", time: "08:35", isMe: true },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (input.trim()) {
      setMessages([...messages, {
        id: Date.now().toString(),
        text: input,
        sender: "Tôi",
        time: "09:00",
        isMe: true
      }]);
      setInput("");
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
    >
      {/* Header Tối ưu */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={28} color="#333" />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>{groupName}</Text>
          <Text style={styles.headerStatus}>25 thành viên đang online</Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="ellipsis-vertical" size={20} color="#333" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: 15 }}
        renderItem={({ item }) => (
          <View style={[styles.msgBox, item.isMe ? styles.myMsg : styles.theirMsg]}>
            {!item.isMe && <Text style={styles.senderName}>{item.sender}</Text>}
            <View style={[styles.bubble, item.isMe ? styles.myBubble : styles.theirBubble]}>
              <Text style={item.isMe ? styles.myText : styles.theirText}>{item.text}</Text>
            </View>
            <Text style={styles.timeText}>{item.time}</Text>
          </View>
        )}
      />

      <View style={styles.inputArea}>
        <TextInput 
          style={styles.textInput} 
          placeholder="Nhắn tin cho nhóm..." 
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
          <Ionicons name="send" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F7F9" },
  header: { flexDirection: 'row', alignItems: 'center', padding: 15, backgroundColor: '#fff', paddingTop: 50, borderBottomWidth: 1, borderBottomColor: '#EEE' },
  headerTitleContainer: { flex: 1, marginLeft: 10 },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  headerStatus: { fontSize: 11, color: '#4CAF50' },
  msgBox: { marginBottom: 15, maxWidth: '80%' },
  myMsg: { alignSelf: 'flex-end', alignItems: 'flex-end' },
  theirMsg: { alignSelf: 'flex-start' },
  senderName: { fontSize: 10, color: '#888', marginBottom: 2 },
  bubble: { padding: 12, borderRadius: 15 },
  myBubble: { backgroundColor: '#4CAF50', borderBottomRightRadius: 2 },
  theirBubble: { backgroundColor: '#fff', borderBottomLeftRadius: 2, elevation: 1 },
  myText: { color: '#fff' },
  theirText: { color: '#333' },
  timeText: { fontSize: 9, color: '#AAA', marginTop: 3 },
  inputArea: { flexDirection: 'row', padding: 15, backgroundColor: '#fff', alignItems: 'center' },
  textInput: { flex: 1, backgroundColor: '#F0F0F0', borderRadius: 20, paddingHorizontal: 15, height: 40 },
  sendBtn: { marginLeft: 10, backgroundColor: '#4CAF50', width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' }
});

export default ChatGroupScreen;