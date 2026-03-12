import firestore from '@react-native-firebase/firestore';

export const updateMaxPointsAndTitleIfNeeded = async (uid: string) => {
  try {
    const userRef = firestore().collection('users').doc(uid);
    const doc = await userRef.get();

    if (!doc.exists) return null;

    const data = doc.data();
    if (!data) return null;

    const { points = 0, maxPoints = 0, title: currentTitle = '' } = data;

    // Xác định maxPoints mới
    const updatedMaxPoints = points > maxPoints ? points : maxPoints;

    // Xác định title mới dựa trên maxPoints mới
    const newTitle = getTitleFromPoints(updatedMaxPoints);

    // Chỉ update nếu có thay đổi
    const updatedFields: Partial<typeof data> = {};
    if (updatedMaxPoints !== maxPoints) updatedFields.maxPoints = updatedMaxPoints;
    if (newTitle !== currentTitle) updatedFields.title = newTitle;

    if (Object.keys(updatedFields).length > 0) {
      await userRef.update(updatedFields);
    }

    // Trả về dữ liệu mới để có thể setState
    return { ...data, ...updatedFields };
  } catch (error) {
    console.error('❌ Failed to update maxPoints or title:', error);
    return null;
  }
};

// Hàm xác định danh hiệu dựa trên maxPoints
const getTitleFromPoints = (maxPoints: number): string => {
  if (maxPoints > 600) return 'Tướng Quân Xanh';
  if (maxPoints > 350) return 'Thủ Lĩnh Môi Trường';
  if (maxPoints > 200) return 'Đội Trưởng Tái Chế';
  if (maxPoints > 125) return 'Bình Nhí Thu Gom';
  if (maxPoints > 75) return 'Tân Binh Xanh';
  return 'Người Dùng Mới';
};
