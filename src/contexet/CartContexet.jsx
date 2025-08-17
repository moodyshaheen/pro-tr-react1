// الواردات (Imports):
// - axios: مكتبة HTTP لجلب بيانات المنتجات من JSON Server
// - useState, createContext: من React لإدارة الحالة وإنشاء السياق
// - toast: من react-toastify لعرض إشعارات منبثقة جميلة (نجاح، معلومات، خطأ)
// - Swal: من sweetalert2 لعرض نوافذ تأكيد جميلة عند حذف المنتجات
import axios from "axios";
import { useState, createContext, useEffect } from "react";
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { jsx } from "react/jsx-runtime";
import Swal from "sweetalert2";

// إنشاء سياق السلة ليكون مصدر مشترك لحالة السلة عبر التطبيق
export const CartContext = createContext();

export const CreatContexetProvider = ({ children }) => {
  // cartIdes: كائن يحتوي معرفات المنتجات في السلة مع كمياتها {productId: quantity}
  // مثال: {1: 2, 3: 1} يعني منتج رقم 1 بكمية 2، ومنتج رقم 3 بكمية 1
  // تُستخدم في: Project.jsx (لإضافة المنتج)، Cart.jsx (لعرض الكميات)، getproductofcart (لجلب البيانات)
  const [cartIdes, setCartIdes] = useState({});

  // recordes: مصفوفة تحتوي بيانات المنتجات الموجودة في السلة (الاسم، السعر، الصورة، إلخ)
  // تُملأ عبر getproductofcart وتُستخدم في: Cart.jsx لعرض تفاصيل المنتجات
  const [recordes, setrecordes] = useState([]);

  // isLodingRecordes: حالة تحميل خاصة بجلب بيانات منتجات السلة من السيرفر
  // تُستخدم في: Cart.jsx لعرض مؤشر تحميل أثناء جلب بيانات المنتجات
  const [isLodingRecordes, setSetIsLodingrecordes] = useState(false);

  // errorRecordes: رسالة الخطأ في حالة فشل جلب بيانات منتجات السلة
  // تُستخدم في: Cart.jsx لعرض رسالة خطأ للمستخدم
  const [errorRecordes, setErrorRecordes] = useState(null);


  useEffect(()=>{
   let x =localStorage.getItem('cartIdes')
   if(x){
    setCartIdes(JSON.parse(x))
   }else{
    setCartIdes({})
   }
  },[])

  // addToCart: تُضيف منتج إلى السلة أو تزيد كميته إن كان موجودًا
  // المُدخل: id (معرف المنتج)، stock (الكمية المتاحة في المخزون)
  // المنطق: 
  // - إذا المنتج غير موجود: أضفه بكمية 1 + إشعار نجاح
  // - إذا موجود وكميته أقل من المخزون: زد الكمية + إشعار معلومات
  // - إذا وصلت للحد الأقصى: إشعار خطأ + لا تزيد
  // تُستخدم في: Project.jsx عند الضغط على زر "Add to Cart"
  const addToCart = (id, stock) => {
    if (!cartIdes[id]) {
      cartIdes[id] = 1;
      toast.success("Product added for the first time!");
    } else if (cartIdes[id] < stock) {
      cartIdes[id]++;
      toast.info(`Product added ${cartIdes[id]} times`);
    } else {
      toast.error("Reached maximum stock limit!");
      return; // لا تزيد العدد فوق الـ stock
    }
   console.log(id,stock)


    setCartIdes({ ...cartIdes });
  };
  // removeFromCart: تُحذف منتج من السلة تمامًا
  // المُدخل: id (معرف المنتج)
  // تُحذف المنتج من cartIdes + تعرض نافذة تأكيد جميلة + إشعار نجاح
  // تُستخدم في: Cart.jsx عند الضغط على زر "Remove From Cart"
  const removeFromCart = (id) => {
    if (cartIdes[id]) {
      delete cartIdes[id];
      setCartIdes({ ...cartIdes });
      Swal.fire({
        icon: "success",
        title: "Product removed from cart!",
        showConfirmButton: false,
        timer: 1500,
      });
    }
  };

  // getproductofcart: تجلب بيانات المنتجات الموجودة في السلة من JSON Server
  // المنطق:
  // - تحول معرفات المنتجات في cartIdes إلى query string (مثال: "id=1&id=3")
  // - تجلب البيانات من: http://localhost:3000/Products?id=1&id=3
  // - تضع النتيجة في recordes لعرضها في Cart.jsx
  // - تُستدعى تلقائيًا في Cart.jsx عند تغيّر cartIdes
  const getproductofcart = async () => {
    const allIdes = Object.keys(cartIdes);
    const conCtonatIdes = allIdes.map((id) =>  `id=${id}`).join("&");
    try {
      setSetIsLodingrecordes(true);
      if (allIdes.length > 0) {
        const { data } = await axios.get(
          `http://localhost:3000/Products?${conCtonatIdes}`
        );
        console.log(data)
        setrecordes(data);
      } else {
        setrecordes([]);
      }
    } catch (error) {
      setErrorRecordes(error.message);
    } finally {
      setSetIsLodingrecordes(false);
    }
  };

   const handelChangeAmount = (id , amount)=>{

    cartIdes[id] =+ amount
    setrecordes([...recordes])

   }

  useEffect(()=>{
    localStorage.setItem('cartIdes' , JSON.stringify(cartIdes))

  }, [ cartIdes , recordes ])

   
  const clearcart = () => {
    setrecordes( [] )
    setCartIdes({})
  }

  // تمرير القيم والدوال عبر المزود (Provider) ليتم استخدامها في بقية أنحاء التطبيق
  // - cartIdes: تُستخدم في Project.jsx (لإضافة المنتج)، Cart.jsx (لعرض الكميات)
  // - recordes: تُستخدم في Cart.jsx لعرض تفاصيل المنتجات
  // - isLodingRecordes: تُستخدم في Cart.jsx لعرض مؤشر التحميل
  // - errorRecordes: تُستخدم في Cart.jsx لعرض رسائل الخطأ
  // - getproductofcart: تُستخدم في Cart.jsx لجلب بيانات المنتجات
  // - addToCart: تُستخدم في Project.jsx لإضافة المنتج للسلة
  // - removeFromCart: تُستخدم في Cart.jsx لحذف المنتج من السلة
  return (
    <CartContext.Provider
      value={{
        cartIdes,
        recordes,
        isLodingRecordes,
        errorRecordes,
        getproductofcart,
        addToCart,
        removeFromCart,
        handelChangeAmount,
        clearcart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
