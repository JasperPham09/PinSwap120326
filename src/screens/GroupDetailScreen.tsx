import React, { useState } from "react";
import {
  View, Text, StyleSheet, Image, FlatList, 
  TouchableOpacity, StatusBar
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RootStackParamList } from "../@types/types";

const GroupDetailScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'GroupDetail'>>();
  const insets = useSafeAreaInsets();
  
  // Lấy params (groupId và groupName) để truyền tiếp sang màn hình Chat
  const { groupId, groupName } = route.params;

  const [posts] = useState([
    { 
        id: "p1", 
        user: "Minh Quân", 
        avatar: "https://i.pravatar.cc/150?u=a", 
        content: "🌿 Chiến dịch dọn rác tuần này bắt đầu từ 7h sáng chủ nhật nhé mọi người!", 
        time: "2 giờ trước" 
    }
  ]);

  const HeaderInfo = () => (
    <View style={styles.headerInfoContainer}>
      {/* Khối Cover Image */}
      <View style={styles.coverWrapper}>
        <Image 
          source={{ uri: "https://picsum.photos/800/450" }} 
          style={styles.coverImage} 
        />
        
        <TouchableOpacity 
          onPress={() => navigation.goBack()} 
          style={[styles.backButtonAbsolute, { top: insets.top + 10 }]}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.moreButtonAbsolute, { top: insets.top + 10 }]}
        >
          <Ionicons name="ellipsis-horizontal" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.groupMeta}>
        <Text style={styles.groupTitle}>{groupName}</Text>
        <Text style={styles.memberCount}>1.2K thành viên • 45 đang hoạt động</Text>
        
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.joinedBtn}>
            <Text style={styles.joinedText}>Đã tham gia</Text>
            <Ionicons name="chevron-down" size={16} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.inviteBtn}>
            <Ionicons name="person-add" size={16} color="#fff" />
            <Text style={styles.inviteText}>Mời</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Tabs - Chỉnh sửa logic ở đây */}
      <View style={styles.tabContainer}>
        <View style={[styles.tabButton, styles.tabActive]}>
          <Text style={[styles.tabText, styles.tabTextActive]}>Bài viết</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.tabButton} 
          onPress={() => navigation.navigate("ChatGroupScreen", { 
            groupId: groupId || 'default_id', 
            groupName: groupName 
          })}
        >
          <View style={styles.rowTab}>
            <Text style={styles.tabText}>Chat nhóm</Text>
            {/* Thêm một chấm xanh nhỏ báo hiệu có tin nhắn mới cho chuyên nghiệp */}
            <View style={styles.onlineDot} />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      
      <View style={{ flex: 1, backgroundColor: '#F0F2F5' }}>
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={HeaderInfo}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.postCard}>
              <View style={styles.postHeader}>
                <Image source={{ uri: item.avatar }} style={styles.postAvatar} />
                <View>
                  <Text style={styles.postUser}>{item.user}</Text>
                  <Text style={styles.postTime}>{item.time}</Text>
                </View>
              </View>
              <Text style={styles.postContent}>{item.content}</Text>
              
              {/* Thêm phần tương tác bài viết cho giống thật */}
              <View style={styles.postFooter}>
                <TouchableOpacity style={styles.footerAction}>
                  <Ionicons name="heart-outline" size={20} color="#65676b" />
                  <Text style={styles.footerActionText}>Thích</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerAction}>
                  <Ionicons name="chatbubble-outline" size={18} color="#65676b" />
                  <Text style={styles.footerActionText}>Bình luận</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
        
        {/* Nút viết bài mới */}
        <TouchableOpacity style={styles.fab}>
          <Ionicons name="pencil" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default GroupDetailScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  coverWrapper: { position: 'relative' },
  coverImage: { width: '100%', height: 220 },
  backButtonAbsolute: {
    position: 'absolute',
    left: 15,
    backgroundColor: 'rgba(0,0,0,0.4)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  moreButtonAbsolute: {
    position: 'absolute',
    right: 15,
    backgroundColor: 'rgba(0,0,0,0.4)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  headerInfoContainer: { backgroundColor: '#fff' },
  groupMeta: { padding: 15 },
  groupTitle: { fontSize: 24, fontWeight: 'bold', color: '#1c1e21' },
  memberCount: { fontSize: 14, color: '#65676b', marginTop: 4 },
  actionRow: { flexDirection: 'row', marginTop: 15, gap: 10 },
  joinedBtn: { flex: 1, backgroundColor: '#E4E6EB', height: 36, borderRadius: 8, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 5 },
  joinedText: { fontWeight: '600', color: '#050505', fontSize: 14 },
  inviteBtn: { flex: 1, backgroundColor: '#54bc5e', height: 36, borderRadius: 8, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 5 },
  inviteText: { fontWeight: '600', color: '#fff', fontSize: 14 },
  tabContainer: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#E4E6EB', height: 48, marginTop: 10 },
  tabButton: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  tabActive: { borderBottomWidth: 3, borderBottomColor: '#54bc5e' },
  tabText: { fontSize: 14, fontWeight: '600', color: '#65676b' },
  tabTextActive: { color: '#54bc5e' },
  rowTab: { flexDirection: 'row', alignItems: 'center' },
  onlineDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#54bc5e', marginLeft: 6 },
  postCard: { backgroundColor: '#fff', padding: 15, marginBottom: 8 },
  postHeader: { flexDirection: 'row', marginBottom: 10 },
  postAvatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  postUser: { fontWeight: 'bold', fontSize: 15 },
  postTime: { color: '#65676b', fontSize: 12 },
  postContent: { fontSize: 15, color: '#1c1e21', lineHeight: 22 },
  postFooter: { flexDirection: 'row', marginTop: 15, paddingTop: 10, borderTopWidth: 0.5, borderTopColor: '#E4E6EB' },
  footerAction: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 },
  footerActionText: { color: '#65676b', fontWeight: '600', fontSize: 13 },
  fab: { 
    position: 'absolute', bottom: 25, right: 20, 
    backgroundColor: '#54bc5e', width: 56, height: 56, 
    borderRadius: 28, justifyContent: 'center', alignItems: 'center', 
    elevation: 5, shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 5, shadowOffset: { width: 0, height: 2 } 
  },
});