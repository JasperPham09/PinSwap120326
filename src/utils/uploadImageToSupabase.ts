// utils/uploadImageToSupabase.ts
import RNFS from "react-native-fs";
import { decode } from "base64-arraybuffer";
import { supabase } from "./supabaseClient";
import { Platform } from "react-native";

export const uploadAvatarAndSaveUrl = async (uri: string, userId: string) => {
  try {
    // 1️⃣ Xử lý đường dẫn file chuẩn xác cho từng OS
    let filePath = uri;
    if (Platform.OS === "android" && uri.startsWith("file://")) {
      filePath = uri.replace("file://", "");
    }
    // Một số thư viện trên iOS trả về đường dẫn có khoảng trắng được mã hóa thành %20
    filePath = decodeURI(filePath);

    // 2️⃣ Đọc file local thành base64
    // Sử dụng try-catch riêng cho phần đọc file để bắt lỗi nếu file không tồn tại
    const base64 = await RNFS.readFile(filePath, "base64");

    // 3️⃣ Chuyển base64 → ArrayBuffer
    const arrayBuffer = decode(base64);

    // 4️⃣ Tạo tên file duy nhất (Dùng timestamp để tránh cache ảnh cũ)
    const fileExt = uri.split('.').pop() || 'jpg'; // Lấy đuôi file gốc
    const path = `${userId}_${Date.now()}.${fileExt}`;

    // 5️⃣ Upload lên Supabase Storage
    const { error: uploadError } = await supabase.storage
      .from("avatars") // Tên Bucket bạn tạo trên Dashboard
      .upload(path, arrayBuffer, {
        contentType: `image/${fileExt === 'png' ? 'png' : 'jpeg'}`,
        upsert: true,
      });

    if (uploadError) {
      throw new Error(`Supabase upload error: ${uploadError.message}`);
    }

    // 6️⃣ Lấy public URL
    const { data } = supabase.storage.from("avatars").getPublicUrl(path);

    if (!data?.publicUrl) {
      throw new Error("Không lấy được Public URL");
    }

    console.log("✅ Upload thành công:", data.publicUrl);
    return data.publicUrl;

  } catch (err: any) {
    console.error("❌ Lỗi uploadAvatarAndSaveUrl:", err.message || err);
    return null;
  }
};