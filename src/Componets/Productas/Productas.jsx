import { useContext } from 'react';
import Project from '../../Common/Projectes/Project';
import { displayContexet } from '../../contexet/DisplayContexet';
import LotyHendeler from '../../Common/LotiyHendelar/lotyHendeler';
import MyLoader from '../../assets/skelton/ProductScelton';

function Productas() {
  const { mainStor, isLoding, errorMainStor } = useContext(displayContexet);

  return (
    // حاوية رئيسية فيها مسافة من الأسفل (pb-5) ومسافة خارجية رأسية (my-5)
    <div className="products container pb-5 my-5">
      
      {/* عنوان الصفحة - وسط الصفحة بالكامل */}
      <div className="text-center w-100">
        <b className="fs-1" style={{ color: 'var(--main-color)' }}>
          Products
        </b>
      </div>

      {/* صف من الأعمدة (Grid system من Bootstrap) */}
      <div className="row g-3 my-4 container">
        {isLoding ? (
          // تحميل وهمي باستخدام شيلتون لو البيانات لسه بتيجي
          <MyLoader />
        ) : errorMainStor ? (
          // لو حصل خطأ في جلب البيانات من الـ API
          <LotyHendeler status="apierr" />
        ) : mainStor && mainStor.length > 0 ? (
          // لو في منتجات، يعرض كل منتج باستخدام مكون Project
          mainStor.map((item) => <Project key={item.id} item={item} />)
        ) : (
          // لو مفيش منتجات نهائي
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
}

export default Productas;
