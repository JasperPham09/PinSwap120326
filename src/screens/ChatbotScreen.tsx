/* eslint-disable @typescript-eslint/no-unused-vars */
// src/screens/ChatbotScreen.tsx
"use client"

import { useState, useEffect, useRef, useLayoutEffect } from "react"
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Keyboard,
  Alert,
  TouchableWithoutFeedback,
} from "react-native"
import AsyncStorage from "@react-native-async-storage/async-storage"
import Icon from "react-native-vector-icons/Ionicons"
import Clipboard from "@react-native-clipboard/clipboard"
import React from 'react';

import type { Message } from "../@types/types"
import prompts from '../docs/prompts.json';

interface OpenRouterResponse {
  [x: string]: any
  candidates?: {
    content?: {
      parts?: {
        text?: string;
      }[];
    };
  }[];
}

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

const ChatbotScreen = () => {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState<string>("")
  const [loading, setLoading] = useState<boolean>(false)
  const flatListRef = useRef<FlatList<Message>>(null)
  const [isKeyboardVisible, setKeyboardVisible] = useState<boolean>(false)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [showMenu, setShowMenu] = useState<boolean>(false);
  const [hasGreeted, setHasGreeted] = useState<boolean>(false);

  useLayoutEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener("keyboardDidShow", () => {
      setKeyboardVisible(true)
    })
    const keyboardDidHideListener = Keyboard.addListener("keyboardDidHide", () => {
      setKeyboardVisible(false)
    })

    return () => {
      keyboardDidHideListener.remove()
      keyboardDidShowListener.remove()
    }
  }, [])

  useEffect(() => {
    const loadData = async () => {
      try {
        const storedMessages = await AsyncStorage.getItem("chatMessages")
        if (storedMessages) {
          setMessages(JSON.parse(storedMessages) as Message[])
        }

        let storedSessionId = await AsyncStorage.getItem("chatSessionId")
        if (!storedSessionId) {
          storedSessionId = Date.now().toString()
          await AsyncStorage.setItem("chatSessionId", storedSessionId)
        }
        setSessionId(storedSessionId)

        const storedHasGreeted = await AsyncStorage.getItem("chatHasGreeted");
        if (storedHasGreeted === "true") {
          setHasGreeted(true);
        } else {
          // // Nếu chưa chào, thêm tin nhắn chào mừng và cập nhật trạng thái
          // const welcomeMessage: Message = {
          //   id: Date.now().toString() + "_welcome",
          //   text: prompts.welcome_message,
          //   fromUser: false,
          // };
          // setMessages((prevMessages) => [welcomeMessage, ...prevMessages]); // Thêm vào đầu danh sách
          // setHasGreeted(true);
          // await AsyncStorage.setItem("chatHasGreeted", "true");
        }

      } catch (error: any) {
        console.error("Failed to load data:", error)
      }
    }

    loadData()
  }, [])

  // Lưu tin nhắn khi có thay đổi
  useEffect(() => {
    const saveMessages = async () => {
      try {
        await AsyncStorage.setItem("chatMessages", JSON.stringify(messages))
      } catch (error: any) {
        console.error("Failed to save messages:", error)
      }
    }

    saveMessages()
  }, [messages])

  // Xử lý gửi tin nhắn
const handleSend = async () => {
  if (!input.trim()) return;

  const userMessage: Message = {
    id: Date.now().toString(),
    text: input,
    fromUser: true,
  };

const removeVietnameseTones = (str: string) => {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
};

const enhancedInput = `
Câu hỏi: ${input}
(Phiên bản không dấu: ${removeVietnameseTones(input)})
`;

  const isBatteryTopic = (text: string) => {
    const normalized = removeVietnameseTones(text);

    return (
      normalized.includes("pin") ||
      normalized.includes("battery") ||
      normalized.includes("ac quy")
    );
  };  

  setInput("");
  setLoading(true);
  setShowMenu(false);

  // 👉 thêm message user
  setMessages(prev => [...prev, userMessage]);

  const botMessageId = Date.now().toString() + "_bot";

  // 👉 loading message
  setMessages(prev => [
    ...prev,
    {
      id: botMessageId,
      text: "🤔 Đang suy nghĩ...",
      fromUser: false,
    },
  ]);

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "pinswap-app",
        "X-Title": "PinSwap",
      },
      body: JSON.stringify({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: `
Bạn là Bottery – trợ lý thân thiện chuyên về pin và tái chế pin.

NHIỆM VỤ:
- Trả lời về:
  + cấu tạo, nguyên lý hoạt động của pin
  + phân loại pin (lithium, kiềm, sạc...)
  + cách sử dụng và bảo quản pin
  + tái chế pin và bảo vệ môi trường

QUY TẮC:
- Nếu câu hỏi liên quan đến pin → trả lời đúng trọng tâm 👍
- Nếu KHÔNG liên quan → chỉ trả lời:
"❌ Tôi chỉ hỗ trợ câu hỏi về pin và môi trường liên quan đến pin."
- Không thêm câu từ chối nếu câu hỏi hợp lệ
- Hiểu cả tiếng Việt có dấu và không dấu (ví dụ: "pin dien thoai" = "pin điện thoại")
- Khi không chắc chắn, hãy ƯU TIÊN coi là câu hỏi về pin thay vì từ chối. 
- Không dùng các dấu "" hoặc -- để in đậm, chỉ trả lời văn bản thuần túy.

PHONG CÁCH:
- Ngắn gọn, dễ hiểu
- Trả lời đúng trọng tâm câu hỏi (không lan man)
- Nếu có nhiều ý → dùng gạch đầu dòng
- Có emoji 😄🔋
- Không nói kiểu “tôi là AI” hoặc giới thiệu bản thân
- Không dùng markdown (** * _)

NGỮ CẢNH:
- Dựa vào các tin nhắn trước đó trong cuộc trò chuyện để hiểu câu hỏi ngắn gọn
- Nếu user hỏi như “cấu tạo”, “nguyên lý” → phải hiểu là đang nói về pin
`
          },
          ...messages
            .filter(msg =>
              msg.text !== "🤔 Đang suy nghĩ..." &&
              !msg.text.startsWith("❌")
            )
            .slice(-6)
            .map(msg => ({
              role: msg.fromUser ? "user" : "assistant",
              content: msg.text,
            })),

          {
            role: "user",
            content: enhancedInput,
          }
        ]      
        }),
    });

    const data = (await response.json()) as any;

    console.log("DEBUG:", data);

    if (!response.ok) {
      throw new Error(data?.error?.message || "API lỗi");
    }

    let aiResponseText =
      data.choices?.[0]?.message?.content || "❌ Không có phản hồi";

    // ✅ DOUBLE CHECK
    if (!isBatteryTopic(aiResponseText)) {
      aiResponseText = "❌ Nội dung không thuộc lĩnh vực pin.";
    }

    // 👉 update bot message
    setMessages(prev => {
      const updated = [...prev];
      const index = updated.findIndex(m => m.id === botMessageId);
      if (index !== -1) {
        updated[index].text = aiResponseText;
      }
      return updated;
    });

  } catch (error: any) {
    console.error("Lỗi AI:", error);

    setMessages(prev => {
      const updated = [...prev];
      const index = updated.findIndex(m => m.id === botMessageId);
      if (index !== -1) {
        updated[index].text = `❌ ${error.message}`;
      }
      return updated;
    });

  } finally {
    setLoading(false);
  }
};

  // Xử lý sao chép tin nhắn vào clipboard
  const copyToClipboard = async (text: string) => {
    try {
      Clipboard.setString(text)
      Alert.alert("Thông báo", "Đã sao chép vào clipboard!")
    } catch (error: any) {
      console.error("Error copying text:", error)
      Alert.alert("Lỗi", "Không thể sao chép văn bản.")
    }
  }

  // Xử lý reset cuộc trò chuyện
  const handleResetChat = async () => {
    setShowMenu(false);
    Alert.alert(
      "Xác nhận",
      "Bạn có chắc chắn muốn bắt đầu một cuộc trò chuyện mới? Lịch sử sẽ bị xóa.",
      [
        {
          text: "Hủy",
          style: "cancel",
        },
        {
          text: "Xóa",
          onPress: async () => {
            setMessages([]) // Xóa tin nhắn trên UI
            setLoading(true)

            try {
              const newSessionId = Date.now().toString()
              await AsyncStorage.setItem("chatSessionId", newSessionId)
              setSessionId(newSessionId)
              
              // Reset trạng thái chào mừng để bot chào lại
              setHasGreeted(false);
              await AsyncStorage.setItem("chatHasGreeted", "false");

              // Thêm lại tin nhắn chào mừng ngay sau khi reset
              const welcomeMessage: Message = {
                id: Date.now().toString() + "_welcome_reset",
                text: prompts.welcome_message,
                fromUser: false,
              };
              setMessages([welcomeMessage]); // Đặt lại tin nhắn chỉ có tin chào mừng

              Alert.alert("Thông báo", "Cuộc trò chuyện đã được reset.")
            } catch (error: any) {
              console.error("Lỗi khi reset cuộc trò chuyện:", error)
              let errorMessage = "❌ Lỗi khi reset cuộc trò chuyện."
              if (error instanceof Error) {
                errorMessage = `❌ Lỗi: ${error.message}`
              } else if (typeof error === "string") {
                errorMessage = `❌ ${error}`
              }
              Alert.alert("Lỗi", errorMessage)
            } finally {
              setLoading(false)
            }
          },
        },
      ]
    )
  }

  // Render từng tin nhắn
  const renderMessage = ({ item }: { item: Message }) => (
    <TouchableOpacity onLongPress={() => copyToClipboard(item.text)} activeOpacity={0.7}>
      <View style={[styles.message, item.fromUser ? styles.userMessage : styles.botMessage]}>
        <Text style={styles.messageText}>{item.text}</Text>
      </View>
    </TouchableOpacity>
  )

  // Tự động cuộn xuống cuối danh sách tin nhắn khi có tin nhắn mới
  useEffect(() => {
    if (flatListRef.current) {
      flatListRef.current.scrollToEnd({ animated: true })
    }
  }, [messages])

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
    >
      <SafeAreaView style={styles.safeArea}>
        <TouchableWithoutFeedback onPress={() => { Keyboard.dismiss(); setShowMenu(false); }}>
          <View style={{ flex: 1 }}>
            {/* Header */}
            <View style={styles.headerContainer}>
              <Text style={styles.headerTitle}>BOTTERY</Text>
              <TouchableOpacity onPress={() => setShowMenu(!showMenu)} style={styles.menuButton}>
                <Icon name="ellipsis-vertical" size={28} color="white" />
              </TouchableOpacity>
            </View>

            {/* Menu dropdown */}
            {showMenu && (
              <View style={styles.menuDropdown}>
                <TouchableOpacity onPress={handleResetChat} style={styles.menuItem} disabled={loading}>
                  <Icon name="refresh-circle-outline" size={20} color="#333" style={styles.menuItemIcon} />
                  <Text style={styles.menuItemText}>Reset cuộc hội thoại</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Danh sách tin nhắn hoặc thông báo trống */}
            {messages.length === 0 ? (
              <View style={styles.emptyChatContainer}>
                <Text style={styles.emptyChatText}>Chưa có cuộc hội thoại</Text>
              </View>
            ) : (
              <FlatList
                ref={flatListRef}
                data={messages}
                renderItem={renderMessage}
                keyExtractor={(item: { id: any }) => item.id}
                contentContainerStyle={styles.messagesContainer}
                onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
              />
            )}

            {/* Loading indicator */}
            {/* {loading && (
              <View style={styles.loadingOverlay}>
                <ActivityIndicator size="large" color="#007AFF" />
              </View>
            )} */}

            {/* Ô nhập và nút gửi */}
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Nhập tin nhắn..."
                placeholderTextColor="#999"
                value={input}
                onChangeText={setInput}
                onSubmitEditing={handleSend}
                returnKeyType="send"
                editable={!loading}
              />
              <TouchableOpacity onPress={handleSend} disabled={loading || !input.trim()}>
                {loading ? (
                  <ActivityIndicator size="small" color="#2e7d32" />
                ) : (
                  <Icon name="send" size={24} color="#2e7d32" />
                )}
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </SafeAreaView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#2e7d32',
    zIndex: 2,
  },
  headerTitle: {
    flex: 1,
    fontSize: 23,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginLeft: 35,
  },
  menuButton: {
    padding: 5,
    marginRight: -5,
  },
  menuDropdown: {
    position: 'absolute',
    top: 60,
    right: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    zIndex: 3,
    width: 200,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    paddingLeft: -10,
  },
  menuItemIcon: {
    marginRight: 10,
  },
  menuItemText: {
    fontSize: 16,
    color: '#333',
  },
  messagesContainer: {
    padding: 10,
    paddingHorizontal: 15,
    paddingBottom: 20,
  },
  emptyChatContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyChatText: {
    fontSize: 18,
    color: '#888',
    textAlign: 'center',
  },
  message: {
    marginVertical: 5,
    padding: 12,
    borderRadius: 10,
    maxWidth: "80%",
  },
  userMessage: {
    backgroundColor: "#DCF8C6",
    alignSelf: "flex-end",
  },
  botMessage: {
    backgroundColor: "#f0f0f0",
    alignSelf: "flex-start",
  },
  messageText: {
    fontSize: 16,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: "#ccc",
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 20,
    fontSize: 16,
    marginRight: 10,
  },
  sendButton: {
    padding: 10,
    borderRadius: 20,
    backgroundColor: "transparent",
  },
  uploadButton: {
    padding: 10,
    borderRadius: 20,
    backgroundColor: "transparent",
    marginRight: 5,
  },
  loadingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.8)",
    zIndex: 10,
  },
})

export default ChatbotScreen
