// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";
import {getStorage} from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: "qwiikorder-92fda.firebaseapp.com",
  projectId: "qwiikorder-92fda",
  storageBucket: "qwiikorder-92fda.firebasestorage.app",
  messagingSenderId: "804218266181",
  appId: "1:804218266181:web:12f26f4fdb469414ee392c"
};

// Initialize Firebase
const app = getApps().length == 0 ? initializeApp(firebaseConfig): getApp();
const db = getFirestore(app);
const storage = getStorage(app);

export {db, storage};