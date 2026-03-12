// import { createClient } from '@supabase/supabase-js';
// import { decode } from 'base64-arraybuffer';
// import { Platform } from 'react-native';
// // import RNFetchBlob from 'rn-fetch-blob';

// const supabase = createClient(
//     'https://airdwtypeztisoymjbex.supabase.co',
//     'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFpcmR3dHlwZXp0aXNveW1qYmV4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDY3MDYwMjMsImV4cCI6MjA2MjI4MjAyM30.wnuKLAGHbBrp93flko7NTT6pAFGNbMYJAM4kRZ3pZwc'
// );

// export async function uploadImageToSupabase(uri: string, userId: string): Promise<string> {
//   const fileName = `${userId}_${Date.now()}.jpg`;

//   const response = await fetch(uri);
//   const blob = await response.blob();

//   const { data, error } = await supabase.storage
//     .from('avatars')
//     .upload(fileName, blob, {
//       contentType: 'image/jpeg',
//       upsert: true,
//     });

//   if (error) throw error;

//   const { data: publicUrlData } = supabase.storage
//     .from('avatars')
//     .getPublicUrl(data.path);

//   return publicUrlData.publicUrl;
// }


