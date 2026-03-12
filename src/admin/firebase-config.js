// --- CẤU HÌNH FIREBASE DÙNG CHUNG ---

 const firebaseConfig = {
      apiKey: "AIzaSyBuQgq-KUy2WH0_MQVFr1dYNyt9ErkxKr0", // Thay bằng key của bạn
      authDomain: "pinswap-94f78.firebaseapp.com",     // Thay bằng authDomain của bạn
      projectId: "pinswap-94f78",                       // Thay bằng projectId của bạn
      storageBucket: "pinswap-94f78.appspot.com",       // Thay bằng storageBucket của bạn
      messagingSenderId: "950338116401",                // Thay bằng messagingSenderId của bạn
      appId: "1:950338116401:web:580b37e931459782036e10", // Thay bằng appId của bạn
    };

// Khởi tạo Firebase MỘT LẦN DUY NHẤT và tạo các biến dùng chung
const app = firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const firestore = firebase.firestore();