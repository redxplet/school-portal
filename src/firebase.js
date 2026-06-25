import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// هذه الإعدادات تقرأ المفاتيح من ملف .env المخفي لحمايتها
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID
};

// تهيئة تطبيق Firebase
const app = initializeApp(firebaseConfig);

// تصدير الخدمات لاستخدامها في باقي صفحات الموقع
export const db = getFirestore(app); // قاعدة البيانات
export const auth = getAuth(app);    // نظام تسجيل الدخول