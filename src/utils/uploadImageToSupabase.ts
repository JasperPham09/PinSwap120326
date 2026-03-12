// utils/uploadImageToSupabase.ts
import RNFS from "react-native-fs";
import { decode } from "base64-arraybuffer";
import { supabase } from "./supabaseClient";

export const uploadAvatarAndSaveUrl = async (uri: string, userId: string) => {
  try {
    // 1️⃣ Loại bỏ "file://" nếu có (Android/iOS khác nhau)
    const filePath = uri.startsWith("file://") ? uri.replace("file://", "") : uri;

    // 2️⃣ Đọc file local thành base64
    const base64 = await RNFS.readFile(filePath, "base64");

    // 3️⃣ Chuyển base64 → ArrayBuffer
    const arrayBuffer = decode(base64);

    // 4️⃣ Tạo tên file duy nhất
    const fileName = `avatars/${userId}-${Date.now()}.jpg`;

    // 5️⃣ Upload lên Supabase Storage
    const { error } = await supabase.storage
      .from("avatars")
      .upload(fileName, arrayBuffer, {
        contentType: "image/jpeg",
        upsert: true,
      });

    if (error) {
      console.error("❌ Lỗi upload Supabase:", error.message);
      return null;
    }

    // 6️⃣ Lấy public URL
    const { data } = supabase.storage.from("avatars").getPublicUrl(fileName);

    console.log("✅ Upload thành công:", data.publicUrl);
    return data.publicUrl;
  } catch (err) {
    console.error("❌ Lỗi uploadAvatarAndSaveUrl:", err);
    return null;
  }
};
