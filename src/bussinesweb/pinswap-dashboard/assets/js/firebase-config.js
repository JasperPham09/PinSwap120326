const firebaseConfig = {
    apiKey: "AIzaSyBuQgq-KUy2WH0_MQVFr1dYNyt9ErkxKr0",
    authDomain: "pinswap-94f78.firebaseapp.com",
    projectId: "pinswap-94f78",
    storageBucket: "pinswap-94f78.appspot.com",
    messagingSenderId: "950338116401",
    appId: "1:950338116401:web:580b37e931459782036e10"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const firestore = firebase.firestore();
