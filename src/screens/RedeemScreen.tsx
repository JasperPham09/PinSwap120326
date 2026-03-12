import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Button,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { db } from '../services/firebaseConfigApp'; // db = firestore()
import useAuth from '../contexts/AuthContext';
import { addHistory } from '../services/historyService';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';

type Reward = {
  id: string;
  name: string;
  description: string;
  cost: number;
  image?: string;
};

export default function RedeemScreen() {
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [loading, setLoading] = useState(true);
  const [userPoints, setUserPoints] = useState<number>(0);
  const { user } = useAuth.useContext();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const rewardSnap = await db.collection('rewards').get();
        const rewardList: Reward[] = rewardSnap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Reward[];

        if (user?.uid) {
          const userDoc = await db.collection('users').doc(user.uid).get();
          const userData = userDoc.data();
          setUserPoints(userData?.points || 0);
        }

        setRewards(rewardList);
      } catch (err) {
        console.error('Lỗi khi tải dữ liệu:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  const handleRedeem = (reward: Reward) => {
    if (!user?.uid) return;
    if (userPoints < reward.cost) {
      Alert.alert('Không đủ điểm', 'Bạn cần thêm điểm để đổi phần thưởng này.');
      return;
    }

    Alert.alert(
      'Xác nhận đổi quà 🎁',
      `Bạn có chắc chắn muốn đổi "${reward.name}" với ${reward.cost} điểm không?`,
      [
        { text: 'Huỷ', style: 'cancel' },
        {
          text: 'Đồng ý',
          onPress: async () => {
            try {
              const userRef = db.collection('users').doc(user.uid);

              // Trừ điểm trước
              await userRef.update({
                points: userPoints - reward.cost,
              });

              // Lưu yêu cầu đổi quà
              await db.collection('giftRequests').add({
                userId: user.uid,
                rewardId: reward.id,
                rewardName: reward.name,
                cost: reward.cost,
                status: 'pending',
                createdAt: new Date(),
              });

              // ✅ Thêm vào lịch sử
              await addHistory({
                type: 'redeem',
                title: 'Đã đổi quà thành công',
                description: `Bạn đã đổi ${reward.name} với ${reward.cost} điểm.`,
              });

              setUserPoints((prev) => prev - reward.cost);

              Alert.alert(
                '🎉 Đổi thành công',
                `Bạn đã yêu cầu đổi "${reward.name}" thành công!`
              );
            } catch (error) {
              console.error('Lỗi đổi quà:', error);
              Alert.alert('❌ Lỗi', 'Không thể đổi phần thưởng lúc này.');
            }
          },
        },
      ],
      { cancelable: true }
    );
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#28a745" />
        <Text>Đang tải dữ liệu...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đổi Quà</Text>
      <Text style={styles.points}>Điểm hiện tại: {userPoints}</Text>

      <FlatList
        data={rewards}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.rewardCard}>
            <Text style={styles.rewardName}>{item.name}</Text>
            <Text style={styles.rewardDesc}>{item.description}</Text>
            <Text style={styles.rewardCost}>Cần {item.cost} điểm</Text>
            <Button
              title="Đổi quà"
              onPress={() => handleRedeem(item)}
              disabled={userPoints < item.cost}
              color={userPoints < item.cost ? 'gray' : '#28a745'}
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: scale(16), backgroundColor: '#f0f0e0' },
  title: {
    fontSize: moderateScale(24),
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: verticalScale(12),
  },
  points: {
    fontSize: moderateScale(18),
    textAlign: 'center',
    marginBottom: verticalScale(20),
    backgroundColor: '#cfe7d1cc',
    padding: scale(12),
    borderRadius: scale(15),
    width: scale(200),
    alignSelf: 'center',
  },
  rewardCard: {
    backgroundColor: '#fff',
    padding: scale(16),
    borderRadius: scale(12),
    marginBottom: verticalScale(12),
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  rewardName: { fontSize: moderateScale(18), fontWeight: 'bold' },
  rewardDesc: {
    fontSize: moderateScale(14),
    color: '#555',
    marginVertical: verticalScale(4),
  },
  rewardCost: { fontSize: moderateScale(14), marginBottom: verticalScale(8) },
});
