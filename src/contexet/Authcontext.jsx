// الواردات (Imports):
// - نستورد دوال React (createContext, useState, useEffect) لإنشاء سياق وإدارة الحالة ودورة الحياة
// - من firebase/auth: عمليات إنشاء/تسجيل الدخول، ومراقبة تغيّر حالة المصادقة
// - من ملف التهيئة: auth (محرّك المصادقة) و db (مثيل Firestore)
// - من firebase/firestore: دوال للتعامل مع المستندات (doc، getDoc، setDoc)
import {createContext , useEffect, useState} from 'react'
import {createUserWithEmailAndPassword, signInWithEmailAndPassword , onAuthStateChanged ,signOut} from 'firebase/auth'
import { auth, db } from '../firebase/Firebace';
import {doc, getDoc, setDoc} from 'firebase/firestore'

// إنشاء سياق المصادقة ليكون مصدر مشترك للحالة والدوال الخاصة بالمستخدم عبر التطبيق
export const AuthContext = createContext();

export const AuthContextProvider = ({children})=>{
    // isloading: حالة عامّة لعرض مؤشر تحميل أثناء عمليات التسجيل/تسجيل الدخول
    // يُستخدم في: Register.jsx و Login.jsx لإظهار Spinner وإيقاف الزر
    const [isloading, setisloading] = useState(false)

    // lodingdisplaycurrentData: حالة تحميل خاصة بجلب بيانات المستخدم من Firestore بعد تغيّر حالة المصادقة
    // تُستخدم في: Profile.jsx لتحديد عرض اللودر قبل إظهار بيانات البروفايل
    const [lodingdisplaycurrentData , setLodingdisplaycurrentData] = useState( true )

    // currentuser: بيانات المستخدم المخزّنة داخل Firestore (firstName, LastName, ...)
    // تُستخدم في: Profile.jsx لعرض المعلومات داخل البطاقة
    const [currentuser , setCurrentuUser] = useState( null )

    // authUser: كائن المستخدم القادم من Firebase Auth (يحمل خصائص مثل uid, email, photoURL)
    // تُستخدم في: Profile.jsx لعرض photoURL (صورة حساب Google) إن وُجدت
    const [authUser, setAuthUser] = useState(null)

    // registerHendeler: تُسجّل مستخدم جديد عبر Firebase Auth ثم تحفظ بياناته في Firestore
    // المُدخل: كائن بيانات قادم من نموذج Register.jsx يحتوي: firstName, LastName, phoneNumber, emailadress, Password
    // تُعيد: { success: true } عند النجاح، أو { success: false, message } عند الفشل (لاستخدامها في عرض رسائل الخطأ)
    // تُستخدم في: Register.jsx
    const registerHendeler = async (data)=>{
        const { firstName, LastName, phoneNumber, emailadress, Password } = data;
        setisloading(true)
        try {
            // إنشاء المستخدم في Firebase Authentication
            const userdata = await createUserWithEmailAndPassword(auth, emailadress, Password)
            // حفظ بيانات المستخدم في Firestore داخل مجموعة users ومعرّف المستند هو uid
            await setDoc(doc(db,'users', userdata.user.uid),{
                id: userdata.user.uid,
                firstName: firstName,
                LastName: LastName,
                phoneNumber: phoneNumber,
                emailadress: emailadress,
                createdAt: new Date(),
                updatedAt: new Date(),
            })
            return { success: true }
        } catch (error) {
           // خرائط رسائل الأخطاء الشائعة لجعل الرسالة مفهومة للمستخدم
           let message = 'حدث خطأ غير متوقع'
           if (error.code === 'auth/email-already-in-use') message = 'هذا البريد مسجل بالفعل'
           else if (error.code === 'auth/invalid-email') message = 'البريد الإلكتروني غير صالح'
           else if (error.code === 'auth/weak-password') message = 'كلمة المرور ضعيفة'
           else message = error.message
           return { success: false, message }
        } finally {
            setisloading(false)
        }
    }

    // loginHendeler: تُسجّل دخول مستخدم موجود عبر Firebase Auth
    // المُدخل: emailadress, Password قادمان من نموذج Login.jsx
    // تُعيد: { success: true } أو { success: false, message } لعرض الخطأ في الواجهة
    // تُستخدم في: Login.jsx
    const loginHendeler = async (data) => {
        const { emailadress, Password } = data;
        setisloading(true)
        try {
            await signInWithEmailAndPassword(auth, emailadress, Password)
            setLodingdisplaycurrentData(true)
            return { success: true }
        } catch (error) {
            // خرائط رسائل أخطاء تسجيل الدخول الشائعة
            let message = 'حدث خطأ غير متوقع'
            if (error.code === 'auth/invalid-credential') message = 'بيانات الدخول غير صحيحة'
            else if (error.code === 'auth/user-not-found') message = 'المستخدم غير موجود'
            else if (error.code === 'auth/wrong-password') message = 'كلمة المرور غير صحيحة'
            else if (error.code === 'auth/invalid-email') message = 'البريد الإلكتروني غير صالح'
            else message = error.message
            return { success: false, message }
        } finally {
            setisloading(false)
        }
    }

    // fetchUserData: تجلب بيانات المستخدم من Firestore باستخدام uid وتضعها في حالة currentuser
    // تُستدعى داخليًا بعد نجاح المصادقة داخل onAuthStateChanged
    // تُستخدم نتيجتها في: Profile.jsx لعرض معلومات المستخدم
    const fetchUserData = async (uid)=>{
        try {
            const userDoc = await getDoc(doc(db, 'users', uid))
            if (userDoc.exists()) {
                setCurrentuUser(userDoc.data())
            }
        } catch (error) {
            console.error('Error fetching user data:', error)
        }
    }


    const logout = async()=>{
        try {
            await signOut(auth)
            setCurrentuUser(null)
        } catch (error) {


            
        }
    }

    // مراقبة تغيّر حالة المصادقة (تسجيل دخول/خروج) عبر onAuthStateChanged
    // - عند وجود user: نخزن كائن المصادقة في authUser، ثم نجلب بيانات Firestore عبر fetchUserData
    // - عند عدم وجود user: نفرغ currentuser
    // - lodingdisplaycurrentData تضبط إلى false بعد أول تحديث، لكي تتوقف واجهة Profile عن عرض اللودر
    // تُستخدم نتائجها في: Profile.jsx (عرض اللودر/البيانات وصورة الحساب من authUser.photoURL)
    useEffect(()=>{
     const unsubscribe = onAuthStateChanged(auth ,async(user)=>{
         setAuthUser(user || null)
         if (user) {
            await fetchUserData(user.uid)
         } else {
            setCurrentuUser(null)
         }
         setLodingdisplaycurrentData(false)
     })
     // إلغاء الاشتراك عند إلغاء تركيب المكون
     return ()=> unsubscribe()
    },[])

    // تمرير القيم والدوال عبر المزود (Provider) ليتم استخدامها في بقية أنحاء التطبيق
    // - registerHendeler: تُستخدم في Register.jsx
    // - loginHendeler: تُستخدم في Login.jsx
    // - isloading: تُستخدم في Register.jsx و Login.jsx لإظهار حالة التحميل
    // - lodingdisplaycurrentData: تُستخدم في Profile.jsx لعرض اللودر قبل ظهور البيانات
    // - currentuser: تُستخدم في Profile.jsx لعرض بيانات المستخدم
    // - authUser: تُستخدم في Profile.jsx لعرض صورة حساب Google عبر photoURL
    return <AuthContext.Provider value={{
        registerHendeler,
        loginHendeler,
        isloading,
        lodingdisplaycurrentData,
        currentuser,
        authUser,
        logout
    }} >
        {children}
    </AuthContext.Provider>
}