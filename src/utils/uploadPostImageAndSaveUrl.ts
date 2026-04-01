import { supabase } from './supabaseClient';
import firestore from '@react-native-firebase/firestore';

export const uploadPostImageAndSaveUrl = async (uri: string, postId: string, postData: any) => {
  try {
    // 1️⃣ Tạo tên file duy nhất trong bucket 'posts'
    const fileName = `${postId}_${Date.now()}.jpg`;

    // 2️⃣ Tạo Signed URL để upload (Tăng tính bảo mật)
    const { data: signedUrlData, error: signedUrlError } = await supabase
      .storage
      .from('posts')
      .createSignedUploadUrl(fileName);

    if (signedUrlError) throw signedUrlError;

    // 3️⃣ Chuyển đổi URI thành Blob (Xử lý an toàn cho cả Android/iOS)
    const response = await fetch(uri);
    const blob = await response.blob();

    // 4️⃣ Upload bằng phương thức PUT lên Signed URL
    const uploadRes = await fetch(signedUrlData.signedUrl, {
      method: 'PUT',
      body: blob,
      headers: {
        'Content-Type': 'image/jpeg',
      },
    });

    if (!uploadRes.ok) {
      const errorText = await uploadRes.text();
      throw new Error(`Upload thất bại: ${errorText}`);
    }

    // 5️⃣ Lấy Public URL để lưu vào database
    const { data: publicUrlData } = supabase.storage
      .from('posts')
      .getPublicUrl(fileName);

    const publicUrl = publicUrlData?.publicUrl;
    if (!publicUrl) throw new Error('Không lấy được public URL');

    // 6️⃣ Lưu vào Firestore
    // Dùng { merge: true } để an toàn nếu document đã tồn tại
    await firestore().collection('posts').doc(postId).set({
      ...postData,
      image: publicUrl,
      updatedAt: firestore.FieldValue.serverTimestamp(), // Nên thêm thời gian cập nhật
    }, { merge: true });

    console.log("✅ Bài viết đã được lưu với ảnh:", publicUrl);
    return publicUrl;

  } catch (e: any) {
    // JSON.stringify đôi khi không hiện đầy đủ message của Error object
    console.error("❌ Lỗi chi tiết:", e.message || e);
    return null;
  }
};