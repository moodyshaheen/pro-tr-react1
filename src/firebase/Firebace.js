// الواردات (Imports):
// - initializeApp: من Firebase لتهيئة التطبيق
// - getAuth: من Firebase Auth لإنشاء مثيل المصادقة
// - getFirestore: من Firebase Firestore لإنشاء مثيل قاعدة البيانات
import { initializeApp } from 'firebase/app';
import {getAuth} from 'firebase/auth'
import {getFirestore} from 'firebase/firestore'

// إعدادات مشروع Firebase
// هذه البيانات تأتي من Firebase Console عند إنشاء المشروع
const firebaseConfig = {
  apiKey: "AIzaSyAqn6oAXmEmhwAdtwFkLFHsk9jyFbkPALc",        // مفتاح API للوصول لخدمات Firebase
  authDomain: "pro-tre-rec.firebaseapp.com",                   // نطاق المصادقة
  projectId: "pro-tre-rec",                                    // معرف المشروع
  storageBucket: "pro-tre-rec.firebasestorage.app",           // نطاق التخزين (غير مستخدم حالياً)
  messagingSenderId: "592075841790",                          // معرف مرسل الرسائل (غير مستخدم حالياً)
  appId: "1:592075841790:web:c4132cb79218f235e345af",        // معرف التطبيق
  measurementId: "G-TDPX4C362L"                              // معرف التحليلات (غير مستخدم حالياً)
};

// تهيئة Firebase وإنشاء مثيلات الخدمات
const app = initializeApp(firebaseConfig);

// تصدير مثيل المصادقة - يُستخدم في Authcontext.jsx لتسجيل الدخول والتسجيل
export const auth = getAuth(app);

// تصدير مثيل قاعدة البيانات - يُستخدم في Authcontext.jsx لحفظ واسترجاع بيانات المستخدمين
export const db = getFirestore(app);