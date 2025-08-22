// Firebase configuration (your keys)
const firebaseConfig = {
  apiKey: "AIzaSyBXxzuowEG9iOewbZ9_RkAz80kTrhJ7t5U",
  authDomain: "gym-management-system-2dc6f.firebaseapp.com",
  databaseURL: "https://gym-management-system-2dc6f-default-rtdb.firebaseio.com",
  projectId: "gym-management-system-2dc6f",
  storageBucket: "gym-management-system-2dc6f.firebasestorage.app",
  messagingSenderId: "272838940211",
  appId: "1:272838940211:web:a5519e9ca320abfa563546",
  measurementId: "G-TQM2ES70HB"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Firebase Auth + Firestore references
const auth = firebase.auth();
const db = firebase.firestore();

console.log("🔥 Firebase initialized");
