import  { useContext, useState } from 'react'// استيراد useContext و useState من React لإنشاء سياق وإدارة الحالة
import { createContext } from 'react';// استيراد createContext لإنشاء سياق جديد
import {CartContext} from './CartContexet.jsx'// استيراد سياق CartContexet للحصول على بيانات المنتجات في السلة
import {AuthContext} from './Authcontext.jsx'// استيراد سياق AuthContext للحصول على بيانات المستخدم الحالي
import axios from 'axios';


export const PalceOlderContext = createContext();// إنشاء سياق PlaceOlderContext ليكون مصدر مشترك لحالة الطلبات عبر التطبيق
// هذا السياق سيساعد في تتبع الطلبات التي يقوم بها المستخدمين، مثل



export const PalceOlderContextProvider = ({ children }) => {


    const {recordes , cartIdes} = useContext(CartContext) // استيراد بيانات المنتجات من سياق CartContexet
    const {currentuser} = useContext(AuthContext) // استيراد بيانات المستخدم الحالي من سياق AuthContext
     const [orderlist, setOrderlist] = useState({
        // هنا يمكنك تخزين الطلبات التي يقوم بها المستخدم
        // مثال: { orderId: { productId: 1, quantity: 2, status: 'pending' } }
        // هذا سيساعد في تتبع الطلبات التي قام بها المستخدم
        // يمكنك إضافة المزيد من الحقول حسب الحاجة
        userId: null, // معرف المستخدم الذي قام بالطلب
        items : [], // مصفوفة تحتوي على العناصر في الطلب
        subTotal: null, // المجموع الفرعي للطلب

    })

    const items = recordes.map((value) => ({
        ...value, // نسخ كل خصائص المنتج
        amount: cartIdes[value.id]  // إضافة خاصية amount لتحديد الكمية المطلوبة من المنتج
    }))

    const placeOrder = async ( total ) => {
        
        console.log('userId:', currentuser.id);
        console.log('Cadtdata', items);
        console.log('suptotal', total);

        try {
            await axios.post('http://localhost:3000/orders', {
                userId: currentuser.id, // معرف المستخدم الذي قام بالطلب
                items: items, // العناصر في الطلب
                subTotal: total // المجموع الفرعي للطلب 

            })
            return { success: true, message: 'Order placed successfully!' } // إرجاع رسالة نجاح
        } catch (error) {

            return { success: false, message: error.message || 'Failed to place order' } // إرجاع رسالة خطأ في حال فشل الطلب
            
        }
        

    }
   

    return <PalceOlderContext.Provider value={{
        placeOrder

    }}> 
         {children}
        </PalceOlderContext.Provider>
    


}
