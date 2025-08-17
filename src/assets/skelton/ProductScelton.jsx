// الواردات (Imports):
// - ContentLoader: مكون من مكتبة react-content-loader لإنشاء هيكل تحميل (Skeleton Loading)
import ContentLoader from "react-content-loader"

// مكون MyLoader: يعرض هيكل تحميل للمنتجات أثناء جلب البيانات
// الخصائص:
// - speed: سرعة الرسوم المتحركة (2 = سريع)
// - width/height: أبعاد الهيكل (400×160)
// - viewBox: منطقة العرض للرسوم المتحركة
// - backgroundColor: لون خلفية الهيكل (رمادي فاتح)
// - foregroundColor: لون العناصر المتحركة (رمادي أفتح)
// - {...props}: تمرير أي خصائص إضافية
// العناصر المرسومة:
// - rect: مستطيلات تمثل النصوص والعناوين
// - circle: دائرة تمثل صورة المنتج
// يُستخدم في: Shop.jsx، Productas.jsx، FakeStore.jsx، DummyStore.jsx
const MyLoader = (props) => (
  <ContentLoader 
    speed={2}
    width={400}
    height={160}
    viewBox="0 0 400 160"
    backgroundColor="#f3f3f3"
    foregroundColor="#ecebeb"
    {...props}
  >
    {/* عنوان المنتج - مستطيل طويل */}
    <rect x="48" y="8" rx="3" ry="3" width="88" height="6" /> 
    {/* سعر المنتج - مستطيل متوسط */}
    <rect x="48" y="26" rx="3" ry="3" width="52" height="6" /> 
    {/* وصف المنتج - سطر أول */}
    <rect x="0" y="56" rx="3" ry="3" width="410" height="6" /> 
    {/* وصف المنتج - سطر ثاني */}
    <rect x="0" y="72" rx="3" ry="3" width="380" height="6" /> 
    {/* وصف المنتج - سطر ثالث */}
    <rect x="0" y="88" rx="3" ry="3" width="178" height="6" /> 
    {/* صورة المنتج - دائرة */}
    <circle cx="20" cy="20" r="20" />
  </ContentLoader>
)

export default MyLoader
