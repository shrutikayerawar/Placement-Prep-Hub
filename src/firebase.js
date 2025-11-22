// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// ✅ Correct Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBr9zARNHvXtBUPpGVlB1LnfRgZA9gqoBY",
  authDomain: "placement-prep-hub-d2803.firebaseapp.com",
  projectId: "placement-prep-hub-d2803",
  storageBucket: "placement-prep-hub-d2803.appspot.com", // ✅ fixed here (.app ➜ .appspot.com)
  messagingSenderId: "910782786885",
  appId: "1:910782786885:web:60d5d02f64688c4518e22c",
  measurementId: "G-4X4CCFEN4Q"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
