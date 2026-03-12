import React, { useEffect, useState, JSX } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
  Modal,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';
import moment from 'moment';
import 'moment/locale/vi';

type HistoryType = "like" | "comment" | "request" | "redeem" | "share"

interface HistoryItem {
  id: string;
  userId: string;
  type: HistoryType;
  title: string;
  description: string;
  time: Date;
}

const iconMap: Record<HistoryType, JSX.Element> = {
  like: <Ionicons name="heart" size={22} color="#e53935" />,
  comment: <Ionicons name="chatbubble-ellipses" size={22} color="#1976d2" />,
  request: <MaterialIcons name="recycling" size={22} color="#388e3c" />,
  redeem: <FontAwesome name="gift" size={22} color="#fbc02d" />,
  share: <Ionicons name="share-social" size={22} color="#43a047" />,
};

export default function HistoryScreen() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const currentUser = auth().currentUser;
  // const [showFilter, setShowFilter] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [filterType, setFilterType] = useState<HistoryType | 'all'>('all');

// Lọc danh sách theo filterType
const filteredHistory = filterType === 'all'
  ? history
  : history.filter(item => item.type === filterType);

  useEffect(() => {

    if (currentUser?.uid) fetchHistory();
  }, [currentUser]);

  const confirmDeleteItem = (id: string) => {
  Alert.alert('Xác nhận', 'Bạn có chắc muốn xoá mục này khỏi lịch sử?', [
    { text: 'Huỷ', style: 'cancel' },
    { text: 'Xoá', style: 'destructive', onPress: () => deleteItem(id) },
  ]);
};

const deleteItem = async (id: string) => {
  try {
    await firestore().collection('history').doc(id).delete();
    setHistory(prev => prev.filter(item => item.id !== id));
  } catch (error) {
    console.error('❌ Lỗi khi xoá mục lịch sử:', error);
    Alert.alert('Lỗi', 'Không thể xoá mục này. Vui lòng thử lại.');
  }
};

  const fetchHistory = async () => {
    try {
      const snapshot = await firestore()
        .collection('history')
        .where('userId', '==', currentUser?.uid)
        .orderBy('time', 'desc')
        .get();

      const items: HistoryItem[] = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          userId: data.userId,
          title: data.title,
          description: data.description,
          time: data.time?.toDate?.() ?? new Date(),
          type: data.type,
        };
      });

      setHistory(items);
    } catch (error) {
      console.error('❌ Lỗi khi tải lịch sử:', error);
    } finally {
      setLoading(false);
    }
  };

  const resetHistory = async () => {
    try {
      const snapshot = await firestore()
        .collection('history')
        .where('userId', '==', currentUser?.uid)
        .get();

      const batch = firestore().batch();
      snapshot.docs.forEach(doc => batch.delete(doc.ref));
      Alert.alert("Thành công!", "Xóa lịch sử thành công!")
      await batch.commit();
      setHistory([]);
    } catch (error) {
      console.error('❌ Lỗi khi reset lịch sử:', error);
    }
  };

  const confirmResetHistory = () => {
    Alert.alert('Xác nhận', 'Bạn có chắc chắn muốn xoá toàn bộ lịch sử?', [
      { text: 'Huỷ', style: 'cancel' },
      { text: 'Xoá', style: 'destructive', onPress: resetHistory },
    ]);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
      {/* <Text style={styles.headerTitle}>Lịch sử hoạt động</Text> */}
      <View style={styles.headerActions}>
        <TouchableOpacity style={styles.headerBtn} onPress={confirmResetHistory}>
          <Ionicons name="trash-outline" size={20} color="white" />
          <Text style={styles.headerBtnText}>Xoá</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerBtn} onPress={() => setShowFilterModal(true)}>
          <Ionicons name="filter-outline" size={20} color="white" />
          <Text style={styles.headerBtnText}>Lọc</Text>
        </TouchableOpacity>
        </View>

          {showFilterModal && (
        <Modal
          visible={showFilterModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowFilterModal(false)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPressOut={() => setShowFilterModal(false)}
          >
            <View style={styles.filterBox}>
              {[
                { key: 'all', label: 'Tất cả' },
                { key: 'like', label: '❤️ Thích' },
                { key: 'comment', label: '🗨️ Bình luận' },
                { key: 'request', label: '🔋 Yêu cầu thu gom' },
                { key: 'redeem', label: '🎁 Đổi quà' },
                { key: 'share', label: '📄 Đăng bài viết' },
              ].map(item => (
                <TouchableOpacity
                  key={item.key}
                  style={[
                    styles.filterOption,
                    filterType === item.key && styles.filterOptionSelected,
                  ]}
                  onPress={() => {
                    setFilterType(item.key as HistoryType | 'all');
                    setShowFilterModal(false);
                  }}
                >
                  <Text style={styles.filterOptionText}>{item.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </TouchableOpacity>
        </Modal>
      )}
      </View>

      {/* Nội dung */}
      <ScrollView contentContainerStyle={styles.content}>
        {loading ? (
          <ActivityIndicator size="large" color="#4caf50" />
        ) : filteredHistory.length === 0 ? (
          <Text style={styles.emptyText}>Chưa có hoạt động</Text>
        ) : (
          filteredHistory.map(item => {
            const icon = iconMap[item.type] ?? (
              <Ionicons name="help-circle" size={22} color="#aaa" />
            );
            return (
              <View key={item.id} style={styles.card}>
                <View style={styles.iconContainer}>{icon}</View>
                <View style={styles.info}>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text style={styles.description}>{item.description}</Text>
                  <Text style={styles.time}>{moment(item.time).fromNow()}</Text>
                </View>

                <TouchableOpacity onPress={() => confirmDeleteItem(item.id)} style={styles.deleteBtn}>
                  <Ionicons name="trash" size={18} color="#e53935" />
                </TouchableOpacity>
              </View>
            );
          })
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f7f3' },
  content: { padding: 16, paddingBottom: 40 },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#e8f5e9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  info: { flex: 1 },
  title: { fontSize: 16, fontWeight: '600', marginBottom: 2 },
  description: { fontSize: 13, color: '#555', marginBottom: 2 },
  time: { fontSize: 11, color: '#999' },
  emptyText: {
    marginTop: 40,
    textAlign: 'center',
    color: '#888',
    fontSize: 14,
  },
filterBtnActive: {
  backgroundColor: '#4caf50',
},
filterTextActive: {
  color: 'white',
},
header: {
  paddingTop: 16,
  paddingHorizontal: 16,
  paddingBottom: 8,
  backgroundColor: '#4caf50',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
},
headerTitle: { fontSize: 18, color: 'white', fontWeight: 'bold' },
headerActions: { flexDirection: 'row', paddingBottom: 5 },
headerBtn: {
  flexDirection: 'row',
  alignItems: 'center',
  marginLeft: 12,
  backgroundColor: '#66bb6a',
  paddingHorizontal: 10,
  paddingVertical: 6,
  borderRadius: 20,
},
headerBtnText: { color: 'white', marginLeft: 6 },

filterBoxSelected: {
  backgroundColor: '#4caf50',
  borderColor: '#4caf50',
},
filterText: {
  fontSize: 13,
  color: '#444',
},
filterTextSelected: {
  color: 'white',
  fontWeight: 'bold',
},
filterContainer: {
  flexDirection: 'column', // đổi từ 'row' → 'column'
  alignItems: 'flex-start',
  gap: 8,
  marginTop: 12,
},
filterBtn: {
  flexDirection: 'row',
  alignItems: 'center',
  paddingVertical: 8,
  paddingHorizontal: 12,
  borderWidth: 1,
  borderColor: '#ccc',
  borderRadius: 20,
  backgroundColor: '#fff',
},
filterBtnSelected: {
  backgroundColor: '#4caf50',
  borderColor: '#4caf50',
},
filterBtnText: {
  marginLeft: 8,
  fontSize: 14,
  color: '#333',
},
filterBtnTextSelected: {
  color: '#fff',
  fontWeight: 'bold',
},
modalOverlay: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.4)',
  justifyContent: 'center',
  alignItems: 'center',
},
filterBox: {
  width: 220,
  backgroundColor: '#fff',
  borderRadius: 12,
  paddingVertical: 10,
  paddingHorizontal: 16,
  elevation: 8,
},
filterOption: {
  paddingVertical: 10,
  borderBottomWidth: 1,
  borderBottomColor: '#eee',
},
filterOptionText: {
  fontSize: 16,
  textAlign: 'center',
},
filterOptionSelected: {
  backgroundColor: '#d0f0c0',
  borderRadius: 8,
},
deleteBtn: {
  padding: 6,
  marginLeft: 8,
},

});
