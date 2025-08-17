import { useContext } from "react";
import { FaHeart } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { CartContext } from "../../contexet/CartContexet";

function Project({ item }) {
  const financlePrice = item.price - (item.price * item.discount) / 100;
  const { addToCart } = useContext(CartContext);
   
  return (
    // عمود واحد من الشبكة (grid) الخاصة بـ Bootstrap - العرض يتغير حسب حجم الشاشة
    <div className="col-lg-3 col-md-6 mb-4"> 
      <div className="card border shadow"> {/* بطاقة Bootstrap جاهزة */}
        <div className="flex p-2" style={{ overflow: "hidden" }}>
          <img
            src={item.image}
            style={{ height: "240px", objectFit: "contain" }}
            className="card-img-top" // كلاس Bootstrap لجعل الصورة في أعلى الكرت
            alt={item.title}
          />
        </div>

        {/* جسم البطاقة، يحتوي على تفاصيل المنتج */}
        <div className="card-body flex flex-column gap-1">
          {/* عنوان المنتج - تنسيق Bootstrap للنص */}
          <b className="fs-4 text-center d-block">{item.title.slice(0, 15)}</b> 
          
          {/* السعر والتخفيض */}
          <p className="fw-bold m-0"> 
            ${financlePrice} EGP <del> {item.discount}% </del>{" "}
          </p>
        </div>

        {/* القسم السفلي - يحتوي على أيقونات */}
        <div className="procces flex justify-content-between w-100 p-2"> 
          <div>
            {/* أيقونة القلب */}
            <FaHeart style={{ color: "var(--main-color)" }} className="icon" />
          </div>
          <div>
            {/* أيقونة السلة */}
            <FaCartShopping
              onClick={() => addToCart(item.id, item.stock)}
              style={{ color: "var(--main-color)", cursor: "pointer" }}
              className="icon"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Project;
