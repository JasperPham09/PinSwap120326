import { supabase } from './supabaseClient';
import firestore from '@react-native-firebase/firestore';
// import { Platform } from 'react-native';

export const uploadPostImageAndSaveUrl = async (uri: string, postId: string, postData: any) => {
  try {
    const fileName = `${postId}_${Date.now()}.jpg`;

    const { data: signedUrlData, error: signedUrlError } = await supabase
      .storage
      .from('posts')
      .createSignedUploadUrl(fileName);

    if (signedUrlError) throw signedUrlError;

    const res = await fetch(uri);
    const blob = await res.blob();

    const uploadRes = await fetch(signedUrlData.signedUrl, {
      method: 'PUT',
      body: blob,
      headers: {
        'Content-Type': 'image/jpeg',
      },
    });

    if (!uploadRes.ok) {
      throw new Error('Upload ảnh thất bại');
    }

    const { data: publicUrlData } = supabase.storage
      .from('posts')
      .getPublicUrl(fileName);

    const publicUrl = publicUrlData?.publicUrl;
    if (!publicUrl) throw new Error('Không lấy được public URL');

    await firestore().collection('posts').doc(postId).set({
      ...postData,
      image: publicUrl,
    });

    return publicUrl;
  } catch (e) {
    console.error("❌ Upload hoặc Firestore lỗi:", JSON.stringify(e));
    return null;
  }
};

