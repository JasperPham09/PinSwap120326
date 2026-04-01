import firestore from '@react-native-firebase/firestore';

/**
 * Hàm xác định danh hiệu dựa trên maxPoints
 * (Nên để cùng logic với màn hình Leaderboard để tránh lệch danh hiệu)
 */
export const getTitleFromPoints = (maxPoints: number): string => {
  if (maxPoints > 600) return 'Tướng Quân Xanh';
  if (maxPoints > 350) return 'Thủ Lĩnh Môi Trường';
  if (maxPoints > 200) return 'Đội Trưởng Tái Chế';
  if (maxPoints > 125) return 'Bình Nhí Thu Gom';
  if (maxPoints > 75) return 'Tân Binh Xanh';
  return 'Người Dùng Mới';
};

export const updateMaxPointsAndTitleIfNeeded = async (uid: string) => {
  const userRef = firestore().collection('users').doc(uid);

  try {
    // Sử dụng Transaction để đảm bảo dữ liệu không bị xung đột khi nhiều nơi cùng ghi
    const result = await firestore().runTransaction(async (transaction) => {
      const userDoc = await transaction.get(userRef);

      if (!userDoc.exists) {
        throw new Error("User không tồn tại!");
      }

      const data = userDoc.data() || {};
      const currentPoints = data.points || 0;
      const currentMaxPoints = data.maxPoints || 0;
      const currentTitle = data.title || '';

      // 1. Logic cập nhật maxPoints
      let updatedMaxPoints = currentMaxPoints;
      if (currentPoints > currentMaxPoints) {
        updatedMaxPoints = currentPoints;
      }

      // 2. Logic cập nhật Title
      const newTitle = getTitleFromPoints(updatedMaxPoints);

      // 3. Kiểm tra thay đổi
      const updates: any = {};
      if (updatedMaxPoints !== currentMaxPoints) {
        updates.maxPoints = updatedMaxPoints;
      }
      if (newTitle !== currentTitle) {
        updates.title = newTitle;
      }

      // Chỉ thực hiện update nếu có sự thay đổi
      if (Object.keys(updates).length > 0) {
        transaction.update(userRef, updates);
      }

      return { ...data, ...updates };
    });

    return result;
  } catch (error) {
    console.error('❌ Lỗi cập nhật Rank/Title:', error);
    return null;
  }
};