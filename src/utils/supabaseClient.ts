// src/utils/supabaseClient.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://rofeskhcqgqeolvrastx.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJvZmVza2hjcWdxZW9sdnJhc3R4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQwMTE4OTYsImV4cCI6MjA4OTU4Nzg5Nn0.3hs_c_zpgN2_GZCDrTNRvKTDk6KPUN3msnoqqN1wwX8';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage, // Giúp lưu phiên đăng nhập trên điện thoại
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});