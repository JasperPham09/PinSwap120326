import React, { useState, useEffect } from "react";
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity, 
  Image, ScrollView, Alert, Dimensions, ActivityIndicator
} from "react-native";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import Ionicons from "react-native-vector-icons/Ionicons";

// ✅ Import từ file config của bạn
import { db, authInstance } from "../services/firebaseConfigApp"; 
import firestore from "@react-native-firebase/firestore";

// Định nghĩa kiểu cho Navigation
type RootStackParamList = {
  ChatGroupScreen: { groupId: string; groupName: string };
  GroupDetail: { groupId: string; groupName: string };
  [key: string]: undefined | object;
};

const { width } = Dimensions.get("window");

const GroupScreen = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  
  // States
  const [tab, setTab] = useState("my_groups"); 
  const [groupName, setGroupName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [myGroups, setMyGroups] = useState<any[]>([]);

  // ✅ Lấy danh sách nhóm thực tế từ Firestore
  useEffect(() => {
  const user = authInstance.currentUser;
  if (!user) {
    console.log("DEBUG: Chưa đăng nhập, không thể lấy nhóm.");
    return;
  }

  console.log("DEBUG: Đang lấy nhóm cho UID:", user.uid);

  // Lắng nghe realtime
  const unsubscribe = db.collection("groups")
    .where("members", "array-contains", user.uid) // Kiểm tra xem UID có trong mảng members không
    .onSnapshot(snapshot => {
      if (snapshot) {
        const groupsData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        console.log("DEBUG: Danh sách nhóm lấy được:", groupsData);
        setMyGroups(groupsData);
      }
    }, error => {
      console.error("Firestore List Error:", error);
    });

  return () => unsubscribe();
}, []);

  const [requests, setRequests] = useState([
    { id: "u1", name: "Minh Quân", avatar: "https://i.pravatar.cc/150?u=a", group: "Biệt Đội Xanh" },
  ]);

  // ✅ Hàm tạo nhóm lên Firestore
  const handleCreateGroup = async () => {
    const user = authInstance.currentUser;
    if (!user) {
      Alert.alert("Thông báo", "Vui lòng đăng nhập để tạo nhóm!");
      return;
    }

    if (!groupName.trim()) {
      Alert.alert("Lỗi", "Vui lòng nhập tên nhóm.");
      return;
    }

    setLoading(true);
    try {
      // Dùng cú pháp của React Native Firebase
      await db.collection("groups").add({
        name: groupName.trim(),
        description: description.trim() || "Tham gia cùng chúng mình để bảo vệ môi trường!",
        leaderId: user.uid,
        members: [user.uid], // Leader mặc định là thành viên đầu tiên
        memberCount: 1,
        image: `https://picsum.photos/seed/${Date.now()}/200`,
        createdAt: firestore.FieldValue.serverTimestamp(), // Dùng Timestamp của SDK
      });

      Alert.alert("Thành công", `Nhóm "${groupName}" đã được tạo!`);
      setGroupName("");
      setDescription("");
      setTab("my_groups"); // Chuyển về tab danh sách
    } catch (error) {
      console.error("Create Group Error:", error);
      Alert.alert("Lỗi", "Không thể tạo nhóm. Vui lòng kiểm tra kết nối mạng.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* --- HEADER --- */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Cộng đồng Xanh</Text>
        <View style={styles.tabContainer}>
          <TouchableOpacity 
            style={[styles.tab, tab === "my_groups" && styles.activeTab]} 
            onPress={() => setTab("my_groups")}
          >
            <Text style={[styles.tabText, tab === "my_groups" && styles.activeTabText]}>Nhóm của tôi</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, tab === "discover" && styles.activeTab]} 
            onPress={() => setTab("discover")}
          >
            <Text style={[styles.tabText, tab === "discover" && styles.activeTabText]}>Khám phá</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {tab === "my_groups" ? (
          <View>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Nhóm bạn đang tham gia</Text>
              <Text style={styles.countText}>{myGroups.length} nhóm</Text>
            </View>

            {myGroups.length === 0 && !loading && (
              <Text style={{ textAlign: 'center', marginTop: 20, color: '#999' }}>Bạn chưa tham gia nhóm nào.</Text>
            )}

            {myGroups.map(item => (
              <TouchableOpacity 
                key={item.id} 
                style={styles.groupCard}
                onPress={() => navigation.navigate("GroupDetail", { 
                  groupId: item.id, 
                  groupName: item.name 
                })}
              >
                <Image source={{ uri: item.image }} style={styles.groupImage} />
                <View style={styles.groupInfo}>
                  <Text style={styles.groupName} numberOfLines={1}>{item.name}</Text>
                  <Text style={styles.memberCount}>
                    <Ionicons name="people-outline" size={12} /> {item.members?.length || 0} thành viên
                  </Text>
                </View>
                <View style={styles.groupAction}>
                  <View style={[styles.badge, { backgroundColor: item.leaderId === authInstance.currentUser?.uid ? '#FF9800' : '#4CAF50' }]}>
                    <Text style={styles.badgeText}>
                      {item.leaderId === authInstance.currentUser?.uid ? 'TRƯỞNG NHÓM' : 'THÀNH VIÊN'}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color="#CCC" />
                </View>
              </TouchableOpacity>
            ))}

            {/* REQUESTS (Dữ liệu mẫu - bạn có thể làm tương tự như Groups sau này) */}
            {requests.length > 0 && (
              <View style={styles.requestSection}>
                <Text style={styles.sectionTitle}>Yêu cầu chờ duyệt</Text>
                {requests.map(req => (
                  <View key={req.id} style={styles.requestCard}>
                    <Image source={{ uri: req.avatar }} style={styles.reqAvatar} />
                    <View style={{ flex: 1, marginLeft: 12 }}>
                      <Text style={styles.reqName}>{req.name}</Text>
                      <Text style={styles.reqSub}>Xin vào: {req.group}</Text>
                    </View>
                    <View style={styles.actionBtns}>
                      <TouchableOpacity style={styles.btnAccept}><Ionicons name="checkmark" color="#fff" size={18}/></TouchableOpacity>
                      <TouchableOpacity style={styles.btnReject}><Ionicons name="close" color="#666" size={18}/></TouchableOpacity>
                    </View>
                  </View>
                ))}
              </View>
            )}
          </View>
        ) : (
          <View>
            {/* FORM TẠO NHÓM */}
            <View style={styles.createCard}>
              <View style={styles.createHeader}>
                <Ionicons name="add-circle" size={24} color="#4CAF50" />
                <Text style={[styles.sectionTitle, { marginVertical: 0, marginLeft: 8 }]}>Bắt đầu nhóm mới</Text>
              </View>
              
              <Text style={styles.label}>Tên nhóm</Text>
              <TextInput 
                style={styles.input} 
                placeholder="Ví dụ: PinSwap Hà Nội..." 
                value={groupName}
                onChangeText={setGroupName}
                placeholderTextColor="#999"
              />

              <Text style={styles.label}>Mô tả</Text>
              <TextInput 
                style={[styles.input, { height: 80, textAlignVertical: 'top' }]} 
                placeholder="Mục tiêu của nhóm là gì?..." 
                value={description}
                onChangeText={setDescription}
                multiline
                placeholderTextColor="#999"
              />

              <TouchableOpacity 
                style={[styles.mainBtn, { backgroundColor: groupName && !loading ? '#4CAF50' : '#CCC' }]}
                disabled={!groupName || loading}
                onPress={handleCreateGroup}
              >
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.mainBtnText}>Tạo Nhóm Ngay</Text>}
              </TouchableOpacity>
            </View>

            <Text style={styles.sectionTitle}>Tin chiêu mộ</Text>
            <View style={styles.recruitCard}>
              <Text style={styles.recruitTitle}>Tìm đồng đội dọn rác khu vực Quận 1</Text>
              <Text style={styles.recruitDesc}>Cần các bạn hỗ trợ thu gom pin tại các điểm chung cư...</Text>
            </View>
          </View>
        )}
        <View style={{ height: 50 }} /> 
      </ScrollView>
    </View>
  );
};

export default GroupScreen;

// Giữ nguyên phần styles của bạn bên dưới...
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F9FA" },
  header: { 
    backgroundColor: "#4CAF50", 
    paddingTop: 50, paddingBottom: 25, paddingHorizontal: 20, 
    borderBottomLeftRadius: 35, borderBottomRightRadius: 35,
    elevation: 5, shadowColor: "#000", shadowOpacity: 0.2, shadowRadius: 10,
  },
  headerTitle: { fontSize: 24, fontWeight: "bold", color: "#fff", textAlign: 'center', marginBottom: 20 },
  tabContainer: { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 12, padding: 5 },
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 10 },
  activeTab: { backgroundColor: '#fff' },
  tabText: { color: '#E8F5E9', fontWeight: '600', fontSize: 14 },
  activeTabText: { color: '#4CAF50', fontWeight: 'bold' },
  content: { padding: 16 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#2C3E50", marginVertical: 12 },
  countText: { fontSize: 12, color: '#888', fontWeight: '500' },
  groupCard: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', 
    padding: 15, borderRadius: 20, marginBottom: 12, elevation: 2,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5
  },
  groupImage: { width: 55, height: 55, borderRadius: 15 },
  groupInfo: { flex: 1, marginLeft: 15 },
  groupName: { fontSize: 17, fontWeight: 'bold', color: '#333' },
  memberCount: { fontSize: 13, color: '#7F8C8D', marginTop: 4 },
  groupAction: { alignItems: 'flex-end' },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  requestSection: { marginTop: 20 },
  requestCard: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', 
    padding: 15, borderRadius: 18, marginTop: 10, borderLeftWidth: 5, borderLeftColor: '#4CAF50'
  },
  reqAvatar: { width: 45, height: 45, borderRadius: 22.5 },
  reqName: { fontWeight: 'bold', fontSize: 15, color: '#333' },
  reqSub: { fontSize: 12, color: '#888', marginTop: 2 },
  actionBtns: { flexDirection: 'row', gap: 10 },
  btnAccept: { backgroundColor: '#4CAF50', padding: 10, borderRadius: 12 },
  btnReject: { backgroundColor: '#F5F5F5', padding: 10, borderRadius: 12 },
  createCard: { backgroundColor: '#fff', padding: 20, borderRadius: 25, elevation: 3 },
  createHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  label: { fontSize: 14, fontWeight: '600', color: '#666', marginBottom: 8, marginLeft: 4 },
  input: { 
    backgroundColor: '#F8F9FA', borderWidth: 1, borderColor: '#EFEFEF', 
    borderRadius: 15, padding: 15, marginBottom: 15, color: '#333'
  },
  mainBtn: { padding: 16, borderRadius: 15, alignItems: 'center', minHeight: 55, justifyContent: 'center' },
  mainBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  recruitCard: { 
    backgroundColor: '#fff', padding: 20, borderRadius: 25, borderLeftWidth: 6, 
    borderLeftColor: '#2196F3', elevation: 2
  },
  recruitTitle: { fontWeight: 'bold', fontSize: 18, color: '#333', lineHeight: 24 },
  recruitDesc: { fontSize: 14, color: '#7F8C8D', marginTop: 8, lineHeight: 20 },
});