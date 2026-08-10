import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const isConfigured = !!import.meta.env.VITE_FIREBASE_API_KEY;

const app = isConfigured ? initializeApp(firebaseConfig) : null;

export const db = isConfigured ? getFirestore(app!) : null;
export const storage = isConfigured ? getStorage(app!) : null;
export const auth = isConfigured ? getAuth(app!) : null;
export const firebaseConfigured = isConfigured;
