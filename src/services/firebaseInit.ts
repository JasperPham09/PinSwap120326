// // File: src/services/firebaseInit.ts
import firebase from '@react-native-firebase/app';
import { firebaseConfig } from './firebaseConfig';

console.log("🔥 Firebase apps:", firebase.apps);

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
  console.log("✅ Firebase initialized successfully from firebaseInit.ts!");
}
else {
  console.log("⚠️ Firebase already initialized, skipping initialization.");
}

