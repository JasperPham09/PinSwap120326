// File: src/services/historyService.ts
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';

type HistoryType = 'like' | 'comment' | 'request' | 'redeem' | 'share';

export const addHistory = async ({
  type,
  title,
  description,
}: {
  type: HistoryType;
  title: string;
  description: string;
}) => {
  const currentUser = auth().currentUser;

  if (!currentUser) return;

  try {
    await firestore().collection('history').add({
      userId: currentUser.uid,
      type,
      title,
      description,
      time: firestore.FieldValue.serverTimestamp(),
    });
    console.log('✅ Ghi lịch sử thành công');
  } catch (error) {
    console.error('❌ Ghi lịch sử thất bại:', error);
  }
};
