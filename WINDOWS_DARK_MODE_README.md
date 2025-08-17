# 🌙 نظام الدارك مود المتوافق مع Windows - Windows Dark Mode System

## ✨ المميزات

### 🔄 تفعيل تلقائي بالكامل
- **تزامن مع Windows**: يتغير تلقائياً مع إعدادات Windows
- **لا حاجة لزر**: يعمل بدون تدخل المستخدم
- **تحديث فوري**: يتغير فور تغيير إعدادات النظام
- **ألوان متوافقة**: ألوان رسمية لـ Windows

## 🚀 كيفية العمل

### 1. التفعيل التلقائي
```jsx
// النظام يتعرف تلقائياً على إعدادات Windows
// لا حاجة لأي إعدادات إضافية
```

### 2. تغيير من Windows
```
Settings → Personalization → Colors → Choose your mode
```

### 3. التطبيق الفوري
```
✅ يتغير فوراً عند تغيير إعدادات Windows
✅ لا حاجة لإعادة تشغيل التطبيق
✅ انتقالات سلسة وجميلة
```

## 🔧 الملفات المحدثة

### ThemeContext.jsx
- `detectWindowsTheme()`: اكتشاف إعدادات Windows
- `applyTheme()`: تطبيق الثيم تلقائياً
- استماع للتغييرات في النظام
- تطبيق فوري عند التغيير

### darkMode.css
- متغيرات CSS للوضعين
- دعم `prefers-color-scheme`
- انتقالات سلسة
- ألوان متوافقة مع Windows

## 🎯 الألوان المستخدمة

### الوضع الفاتح (Windows Light Mode)
```css
--bg-primary: #ffffff
--bg-secondary: #f8f9fa
--text-primary: #212529
--main-color: #cece2b
```

### الوضع الداكن (Windows Dark Mode)
```css
--bg-primary: #1a1a1a
--bg-secondary: #2d2d2d
--text-primary: #ffffff
--main-color: #cece2b
```

## 📱 دعم Windows

### Windows 10/11
- ✅ دعم كامل لـ Windows Dark Mode
- ✅ تحديث تلقائي مع إعدادات النظام
- ✅ ألوان متوافقة مع Windows
- ✅ انتقالات سلسة

### إعدادات Windows
```
1. Settings → Personalization → Colors
2. Choose your mode: Light/Dark
3. التطبيق يتغير تلقائياً
```

## 🔄 كيفية التغيير

### من إعدادات Windows
```
Settings → Personalization → Colors → Choose your mode
```

### من لوحة التحكم
```
Control Panel → Appearance → Personalization → Window Color
```

### من PowerShell
```powershell
# تغيير للوضع الداكن
Set-ItemProperty -Path "HKCU:\SOFTWARE\Microsoft\Windows\CurrentVersion\Themes\Personalize" -Name "AppsUseLightTheme" -Value 0

# تغيير للوضع الفاتح
Set-ItemProperty -Path "HKCU:\SOFTWARE\Microsoft\Windows\CurrentVersion\Themes\Personalize" -Name "AppsUseLightTheme" -Value 1
```

## 🎨 تخصيص الألوان

### إضافة ألوان جديدة
```css
:root {
  --custom-color: #your-color;
}

[data-theme="dark"] {
  --custom-color: #your-dark-color;
}
```

### استخدام الألوان
```css
.my-element {
  background-color: var(--custom-color);
  color: var(--text-primary);
}
```

## 🐛 استكشاف الأخطاء

### المشكلة: لا يتغير الثيم
**الحل**: تأكد من استيراد `darkMode.css` في `index.css`

### المشكلة: الألوان لا تتطابق
**الحل**: تأكد من استخدام متغيرات CSS بدلاً من الألوان الثابتة

### المشكلة: لا يتزامن مع Windows
**الحل**: تأكد من تفعيل Dark Mode في إعدادات Windows

## 📚 أمثلة الاستخدام

### في المكونات
```jsx
import { useTheme } from '../contexet/ThemeContext';

function MyComponent() {
  const { isDarkMode, isLoading } = useTheme();
  
  if (isLoading) return <div>جاري التحميل...</div>;
  
  return (
    <div className={`component ${isDarkMode ? 'dark' : 'light'}`}>
      المحتوى هنا
    </div>
  );
}
```

### في CSS
```css
.my-component {
  background-color: var(--bg-primary);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
}
```

## 🎉 النتيجة النهائية

نظام دارك مود متكامل يوفر:
- ✅ تزامن تلقائي مع Windows
- ✅ لا حاجة لزر تبديل
- ✅ تحديث فوري
- ✅ ألوان متوافقة
- ✅ انتقالات سلسة
- ✅ سهولة الاستخدام

## 🔍 اختبار النظام

### 1. تشغيل التطبيق
```bash
npm run dev
```

### 2. تغيير إعدادات Windows
```
Settings → Personalization → Colors → Dark
```

### 3. مراقبة التغيير
```
✅ يتغير تلقائياً
✅ انتقالات سلسة
✅ ألوان متوافقة
```

---

**تم تطوير هذا النظام بواسطة فريق التطوير** 🚀

**المميزات**: دارك مود تلقائي، توافق Windows، تصميم متجاوب، سهولة الاستخدام
