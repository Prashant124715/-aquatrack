// src/firebase/config.js
// =====================================================
// STEP 1: Replace these values with YOUR Firebase project credentials
// Go to: Firebase Console > Project Settings > Your apps > SDK setup
// =====================================================

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDmw4A8Bgv3SwnCVMAfX_X3s3uXGYIEV2A",
  authDomain: "aquatrack-46d01.firebaseapp.com",
  projectId: "aquatrack-46d01",
  storageBucket: "aquatrack-46d01.firebasestorage.app",
  messagingSenderId: "608617713310",
  appId: "1:608617713310:web:143957f6f1e84421a7b58f"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services we'll use throughout the app
export const db = getFirestore(app);       // Database
export const storage = getStorage(app);    // Image storage
export const auth = getAuth(app);          // Authentication

export default app;
