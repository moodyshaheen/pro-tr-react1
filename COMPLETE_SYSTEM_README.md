# 🛒 نظام المتجر الإلكتروني الكامل - Complete E-Commerce System

## 📋 نظرة عامة
نظام متجر إلكتروني متكامل مبني بـ React.js مع Firebase للمصادقة، JSON Server للبيانات، ونظام دارك مود تلقائي.

## ✨ المميزات الرئيسية

### 🔐 نظام المصادقة
- **تسجيل حساب جديد**: مع التحقق من صحة البيانات
- **تسجيل الدخول**: مع Firebase Authentication
- **ملف شخصي**: عرض بيانات المستخدم
- **تسجيل الخروج**: مع تأكيد

### 🛍️ إدارة المنتجات
- **صفحة رئيسية**: عرض المنتجات المميزة
- **متجر عام**: جميع المنتجات مع ترقيم
- **متجر وهمي**: Fake Store API
- **متجر تجريبي**: Dummy Store API

### 🛒 نظام السلة
- **إضافة منتجات**: مع التحقق من المخزون
- **تعديل الكميات**: مع حدود المخزون
- **حذف منتجات**: مع تأكيد جميل
- **حساب المجموع**: تلقائي

### 📦 نظام الطلبات
- **إنشاء طلب**: من الكارت
- **عرض الطلبات**: صفحة منفصلة
- **حذف الطلبات**: مع تأكيد
- **تتبع الطلبات**: معرف فريد لكل طلب

### 🌙 نظام الدارك مود
- **تلقائي بالكامل**: يتعرف على إعدادات Windows
- **تزامن فوري**: يتغير مع إعدادات النظام
- **ألوان متوافقة**: ألوان رسمية لـ Windows
- **انتقالات سلسة**: تأثيرات بصرية جميلة

## 🏗️ البنية التقنية

### 📁 هيكل الملفات
```
src/
├── contexet/                    # إدارة الحالة
│   ├── Authcontext.jsx         # مصادقة المستخدم
│   ├── CartContexet.jsx        # إدارة السلة
│   ├── DisplayContexet.jsx     # بيانات المنتجات
│   └── ThemeContext.jsx        # إدارة الثيم
├── Pages/                       # صفحات التطبيق
│   ├── Home/                   # الصفحة الرئيسية
│   ├── Shop/                   # المتجر العام
│   ├── FakeStore/              # متجر وهمي
│   ├── DummyStore/             # متجر تجريبي
│   ├── Cart/                   # سلة المشتريات
│   ├── Orders/                 # الطلبات
│   ├── auth/                   # تسجيل/دخول
│   └── Profile/                # الملف الشخصي
├── Common/                      # مكونات مشتركة
│   ├── Navpar/                 # شريط التنقل
│   └── LotiyHendelar/          # مؤشرات التحميل
├── firebase/                    # إعدادات Firebase
├── Valiedations/                # التحقق من صحة البيانات
├── darkMode.css                 # أنماط الدارك مود
└── main.jsx                     # نقطة البداية
```

### 🔧 المكتبات المستخدمة

#### الأساسية
- **React.js**: واجهة المستخدم
- **React Router**: التوجيه
- **Context API**: إدارة الحالة

#### المصادقة والبيانات
- **Firebase**: مصادقة المستخدمين
- **Firestore**: قاعدة البيانات
- **JSON Server**: API تجريبي
- **Axios**: طلبات HTTP

#### التصميم والواجهة
- **Bootstrap**: إطار عمل CSS
- **React Icons**: الأيقونات
- **Swiper**: العروض المتحركة
- **Lottie React**: الرسوم المتحركة

#### الإشعارات والتأكيدات
- **React Toastify**: إشعارات منبثقة
- **SweetAlert2**: نوافذ تأكيد جميلة

## 🎯 كيفية الاستخدام

### 1. تسجيل الدخول
```jsx
// الانتقال لصفحة التسجيل
<Link to="/register">Register</Link>

// الانتقال لصفحة الدخول
<Link to="/login">Login</Link>
```

### 2. إضافة منتج للسلة
```jsx
import { useContext } from 'react';
import { CartContext } from '../contexet/CartContexet';

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  
  return (
    <button onClick={() => addToCart(product.id, product.stock)}>
      Add to Cart
    </button>
  );
}
```

### 3. عرض السلة
```jsx
// الانتقال لصفحة السلة
<Link to="/cart">Cart ({totalItems})</Link>
```

### 4. إنشاء طلب
```jsx
// في صفحة الكارت، اضغط على "Place Order"
// سيتم إنشاء الطلب والانتقال لصفحة الطلبات
```

### 5. عرض الطلبات
```jsx
// الانتقال لصفحة الطلبات
<Link to="/orders">Orders</Link>
```

## 🔐 نظام المصادقة

### Firebase Configuration
```jsx
// firebase/Firebace.js
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-domain.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-bucket.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};
```

### تسجيل مستخدم جديد
```jsx
const { registerHendeler } = useContext(AuthContext);

const handleSubmit = async (data) => {
  const result = await registerHendeler(data);
  if (result.success) {
    // نجح التسجيل
    navigate('/profile');
  }
};
```

## 🛒 نظام السلة

### إضافة منتج
```jsx
const { addToCart } = useContext(CartContext);

// إضافة منتج بكمية 1
addToCart(productId, stock);

// الكمية تزيد تلقائياً مع كل ضغطة
```

### إدارة الكميات
```jsx
const { cartIdes, recordes } = useContext(CartContext);

// عرض الكمية الحالية
const quantity = cartIdes[productId] || 0;

// عرض المنتجات في السلة
recordes.map(product => (
  <ProductCard key={product.id} product={product} />
));
```

## 📦 نظام الطلبات

### إنشاء طلب
```jsx
const handlePlaceOrder = async () => {
  const orderData = {
    items: recordes.map(item => ({
      id: item.id,
      name: item.title,
      price: item.price,
      image: item.image,
      amount: quantities[item.id]
    })),
    subTotal: totalCartPrice,
    date: new Date().toISOString()
  };

  await axios.post('http://localhost:3000/orders', orderData);
};
```

### عرض الطلبات
```jsx
const [orders, setOrders] = useState([]);

useEffect(() => {
  axios.get('http://localhost:3000/orders')
    .then(response => setOrders(response.data));
}, []);
```

## 🌙 نظام الدارك مود

### التفعيل التلقائي
```jsx
// النظام يتعرف تلقائياً على إعدادات Windows
// يتغير فور تغيير إعدادات النظام
// لا حاجة لأي كود إضافي
```

### التحقق من الحالة
```jsx
import { useTheme } from '../contexet/ThemeContext';

function MyComponent() {
  const { isDarkMode, isLoading } = useTheme();
  
  if (isLoading) return <div>جاري التحميل...</div>;
  
  return (
    <div className={isDarkMode ? 'dark' : 'light'}>
      المحتوى هنا
    </div>
  );
}
```

## 🚀 تشغيل المشروع

### 1. تثبيت المكتبات
```bash
npm install
```

### 2. تشغيل JSON Server
```bash
npx json-server --watch db.json --port 3000
```

### 3. تشغيل التطبيق
```bash
npm run dev
```

### 4. فتح المتصفح
```
http://localhost:5173
```

## 🔧 إعدادات Firebase

### 1. إنشاء مشروع Firebase
- اذهب إلى [Firebase Console](https://console.firebase.google.com/)
- أنشئ مشروع جديد
- فعّل Authentication > Email/Password

### 2. تحديث الإعدادات
```jsx
// في firebase/Firebace.js
const firebaseConfig = {
  // ضع إعدادات مشروعك هنا
};
```

## 📱 دعم الأجهزة المحمولة

### تصميم متجاوب
- **Bootstrap Grid**: نظام شبكة متجاوب
- **Media Queries**: أنماط للشاشات المختلفة
- **Touch Friendly**: أزرار مناسبة للمس

## 🐛 استكشاف الأخطاء

### مشاكل شائعة

#### 1. Firebase Authentication
- تأكد من تفعيل Email/Password في Firebase Console
- تحقق من صحة firebaseConfig

#### 2. JSON Server
- تأكد من تشغيل JSON Server على المنفذ 3000
- تحقق من وجود ملف db.json

#### 3. الدارك مود
- تأكد من إضافة ThemeProvider في main.jsx
- تحقق من استيراد darkMode.css

## 📚 المراجع

- [React Documentation](https://reactjs.org/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Bootstrap Documentation](https://getbootstrap.com/)
- [JSON Server](https://github.com/typicode/json-server)

## 🤝 المساهمة

لإضافة ميزات جديدة:
1. اتبع نمط الكود الحالي
2. أضف تعليقات باللغة العربية
3. اختبر على أجهزة مختلفة
4. تأكد من التوافق مع النظام الحالي

---

**تم تطوير هذا النظام بواسطة فريق التطوير** 🚀

**المميزات**: مصادقة كاملة، سلة مشتريات، طلبات، دارك مود تلقائي، تصميم متجاوب
