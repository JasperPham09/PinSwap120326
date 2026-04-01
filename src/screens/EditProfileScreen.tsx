import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  TextInput,
  ScrollView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import firestore from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";
import { launchImageLibrary } from "react-native-image-picker";
import { RootStackParamList } from "../@types/types";
import { uploadAvatarAndSaveUrl } from "../utils/uploadImageToSupabase";
import Icon from "react-native-vector-icons/MaterialIcons";
import Ionicons from "react-native-vector-icons/Ionicons";

type EditProfileScreenNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const EditProfileScreen = () => {
  const navigation = useNavigation<EditProfileScreenNavigationProp>();
  const user = auth().currentUser;

  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [email, setEmail] = useState("");
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Thêm state để lưu dữ liệu gốc ban đầu
  const [originalData, setOriginalData] = useState({
    name: "",
    bio: "",
    email: "",
    imageUri: null as string | null,
  });

  useEffect(() => {
    if (user) {
      const unsubscribe = firestore()
        .collection("users")
        .doc(user.uid)
        .onSnapshot((doc) => {
          if (doc.exists()) {
            const data = doc.data();
            const initialName = data?.name || "";
            const initialBio = data?.bio || "";
            const initialEmail = data?.email || "";
            const initialAvatar = data?.avatarURL || null;

            setName(initialName);
            setBio(initialBio);
            setEmail(initialEmail);
            setImageUri(initialAvatar);

            // Lưu vào bản gốc để so sánh sau này
            setOriginalData({
              name: initialName,
              bio: initialBio,
              email: initialEmail,
              imageUri: initialAvatar,
            });
          }
        });
      return () => unsubscribe();
    }
  }, [user]);

  // Hàm xử lý khi bấm Hủy
  const handleCancel = () => {
    const isChanged =
      name !== originalData.name ||
      bio !== originalData.bio ||
      email !== originalData.email ||
      imageUri !== originalData.imageUri;

    if (isChanged) {
      Alert.alert(
        "Xác nhận hủy",
        "Các thông tin chưa được lưu lại, bạn có muốn tiếp tục hủy không?",
        [
          { text: "Ở lại", style: "cancel" },
          { 
            text: "Tiếp tục hủy", 
            style: "destructive", 
            onPress: () => navigation.goBack() 
          },
        ]
      );
    } else {
      navigation.goBack();
    }
  };

  const pickImage = async () => {
    const result = await launchImageLibrary({
      mediaType: "photo",
      includeBase64: false,
      quality: 0.8,
    });
    if (result.assets && result.assets.length > 0) {
      setImageUri(result.assets[0].uri || null);
    }
  };

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      let avatarUrl = imageUri;
      if (imageUri && !imageUri.includes("supabase.co")) {
        const url = await uploadAvatarAndSaveUrl(imageUri, user.uid);
        if (url) {
          setImageUri(url);
          avatarUrl = url;
        }
      }
      await firestore().collection("users").doc(user.uid).update({
        name,
        bio,
        email,
        avatar: avatarUrl,
        updatedAt: new Date(),
      });
      Alert.alert("Thành công", "Hồ sơ đã được cập nhật");
      navigation.goBack();
    } catch (error) {
      console.error("Lỗi lưu hồ sơ:", error);
      Alert.alert("Lỗi", "Không thể lưu hồ sơ. Vui lòng thử lại.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.avatarWrapper}>
        <TouchableOpacity onPress={pickImage} style={styles.avatarContainer}>
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.avatarPlaceholder]}>
              <Text style={styles.avatarText}>Chọn ảnh</Text>
            </View>
          )}
          <View style={styles.editIcon}>
            <Icon name="edit" size={22} color="#fff" />
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Tên hiển thị</Text>
          <TextInput
            style={styles.input}
            placeholder="Nhập tên của bạn"
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Tiểu sử</Text>
          <TextInput
            style={[styles.input, { height: 80, textAlignVertical: "top" }]}
            placeholder="Giới thiệu ngắn gọn"
            value={bio}
            onChangeText={setBio}
            multiline
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Nhập email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
        </View>
      </View>

      {/* Nhóm nút bấm */}
      <View style={styles.buttonGroup}>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={handleCancel}
          disabled={saving}
        >
          <Text style={styles.cancelText}>Hủy</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.saveButton, saving && { opacity: 0.7 }]}
          onPress={handleSave}
          disabled={saving}
        >
          {saving ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons name="save" size={20} color="#fff" />
              <Text style={styles.saveText}> Lưu</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default EditProfileScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f9f9f9",
  },
  avatarWrapper: {
    marginBottom: 20,
  },
  avatarContainer: {
    position: "relative",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
    borderRadius: 70,
  },
  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 3,
    borderColor: "#4CAF50",
  },
  avatarPlaceholder: {
    backgroundColor: "#eee",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#888",
    fontSize: 14,
  },
  editIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#4CAF50",
    borderRadius: 20,
    padding: 6,
    borderWidth: 2,
    borderColor: "#fff",
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
  },
  inputGroup: {
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
    color: "#333",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 12,
    fontSize: 15,
    backgroundColor: "#fafafa",
  },
  saveButton: {
    flex: 2, // Nút lưu to hơn
    backgroundColor: "#4CAF50",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    marginLeft: 10,
    elevation: 4,
  },
  saveText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  cancelButton: {
    flex: 1, // Nút hủy nhỏ hơn
    backgroundColor: "#fff",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    elevation: 2,
  }, 
  buttonGroup: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
  },
  cancelText: { color: "#666", fontWeight: "600", fontSize: 16 },
});
