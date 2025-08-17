// الواردات (Imports):
// - Navpar: مكون شريط التنقل العلوي (Navigation Bar)
// - Footer: مكون الفوتر السفلي (Footer)
// - Outlet: من React Router لعرض الصفحات الفرعية في المكان المحدد
import Navpar from '../Common/Navpar/Navpar'
import Footer from '../Common/Footer/Footer'
import { Outlet } from 'react-router-dom'

// مكون Layout: التخطيط العام للتطبيق
// يحتوي على:
// - Navpar: شريط التنقل الثابت في الأعلى
// - Outlet: منطقة عرض الصفحات الفرعية (Home, Shop, Cart, إلخ)
// - Footer: الفوتر الثابت في الأسفل
// يُستخدم في: App.jsx كعنصر رئيسي للتطبيق
function Layout() {
  return (
    <>
      {/* شريط التنقل العلوي - يظهر في جميع الصفحات */}
      <Navpar/>
      
      {/* منطقة عرض الصفحات الفرعية - تتغير حسب المسار الحالي */}
      <Outlet/>
      
      {/* الفوتر السفلي - يظهر في جميع الصفحات */}
      <Footer/>
    </>
  )
}

export default Layout