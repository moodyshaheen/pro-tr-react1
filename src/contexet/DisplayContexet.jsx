// الواردات (Imports):
// - axios: مكتبة HTTP لجلب بيانات المنتجات من JSON Server
// - createContext, useEffect, useState: من React لإدارة الحالة وإنشاء السياق ودورة الحياة
import axios from 'axios'
import { createContext, use, useEffect, useState } from 'react'

// إنشاء سياق عرض البيانات ليكون مصدر مشترك لبيانات المنتجات عبر التطبيق
export const displayContexet = createContext()

export const DisplayContexetProvider = ( {children} )=>{

     // === مجموعة بيانات المتجر الرئيسي (mainStore) ===
     // mainStor: مصفوفة تحتوي منتجات المتجر الرئيسي
     // تُستخدم في: Productas.jsx لعرض المنتجات في الصفحة الرئيسية
     const [mainStor , setMainstor] = useState([])
     // isLoding: حالة تحميل خاصة بجلب بيانات المتجر الرئيسي
     // تُستخدم في: Productas.jsx لعرض مؤشر تحميل
     const [isLoding , setIsLoding] = useState(false)
     // errorMainStor: رسالة الخطأ في حالة فشل جلب بيانات المتجر الرئيسي
     // تُستخدم في: Productas.jsx لعرض رسالة خطأ
     const [errorMainStor , setErrorMainStor] = useState(null)

     // === مجموعة بيانات المتجر الوهمي (fakeStore) ===
     // fakeStor: مصفوفة تحتوي منتجات المتجر الوهمي
     // تُستخدم في: FakeStore.jsx لعرض المنتجات في صفحة Fake Store
     const [fakeStor , setFakeStor] = useState([])
     // isLodingFake: حالة تحميل خاصة بجلب بيانات المتجر الوهمي
     // تُستخدم في: FakeStore.jsx لعرض مؤشر تحميل
     const [isLodingFake , setIsLodingFake] = useState(false)
     // errorFakeStor: رسالة الخطأ في حالة فشل جلب بيانات المتجر الوهمي
     // تُستخدم في: FakeStore.jsx لعرض رسالة خطأ
     const [errorFakeStor , setErrorFakeStor] = useState(null)

     // === مجموعة بيانات المتجر التجريبي (dummyStore) ===
     // dummyStor: مصفوفة تحتوي منتجات المتجر التجريبي
     // تُستخدم في: DummyStore.jsx لعرض المنتجات في صفحة Dummy Store
     const [dummyStor , setDummystoer] = useState([])
     // isLodingDummy: حالة تحميل خاصة بجلب بيانات المتجر التجريبي
     // تُستخدم في: DummyStore.jsx لعرض مؤشر تحميل
     const [isLodingDummy , setIsLodingDummy] = useState(false)
     // errorDummyStor: رسالة الخطأ في حالة فشل جلب بيانات المتجر التجريبي
     // تُستخدم في: DummyStore.jsx لعرض رسالة خطأ
     const [errorDummyStor , setErrorDummyStor] = useState(null)
     
     // === مجموعة بيانات جميع المنتجات ===
     // alldata: مصفوفة تحتوي جميع المنتجات من جميع المتاجر
     // تُستخدم في: Shop.jsx لعرض جميع المنتجات مع الترقيم (Pagination)
     const [alldata , setAlldata] = useState([])
     // isLodingAllData: حالة تحميل خاصة بجلب جميع البيانات
     // تُستخدم في: Shop.jsx لعرض مؤشر تحميل
     const [isLodingAllData , setIsLodingAllData] = useState(false)
     // errorAllData: رسالة الخطأ في حالة فشل جلب جميع البيانات
     // تُستخدم في: Shop.jsx لعرض رسالة خطأ
     const [errorAllData , setErrorAllData] = useState(null)

     // getMainStorData: تجلب بيانات المنتجات من المتجر الرئيسي
     // تجلب من: http://localhost:3000/Products?category=mainStore
     // تُستدعى تلقائيًا عند تحميل التطبيق وتُستخدم في: Productas.jsx
     const getMainStorData =  async()=>{
      try {
          setIsLoding(true)
      const {data} = await axios.get('http://localhost:3000/Products?category=mainStore')
      setMainstor(data)
      } catch (err) {
        setErrorMainStor(err.message || err.response.data)
      } finally{
        setIsLoding(false)
      }
     }

     // getFakeStorData: تجلب بيانات المنتجات من المتجر الوهمي
     // تجلب من: http://localhost:3000/Products?category=fakeStore
     // تُستدعى تلقائيًا عند تحميل التطبيق وتُستخدم في: FakeStore.jsx
     const getFakeStorData =  async()=>{
      try {
          setIsLodingFake(true)
      const {data} = await axios.get('http://localhost:3000/Products?category=fakeStore')
      setFakeStor(data)
      } catch (err) {
        setErrorFakeStor(err.message || err.response.data)
      } finally{
        setIsLodingFake(false)
      }
     }

     // getDummyStorData: تجلب بيانات المنتجات من المتجر التجريبي
     // تجلب من: http://localhost:3000/Products?category=dummyStore
     // تُستدعى تلقائيًا عند تحميل التطبيق وتُستخدم في: DummyStore.jsx
     const getDummyStorData =  async()=>{
      try {
          setIsLodingDummy(true)
      const {data} = await axios.get('http://localhost:3000/Products?category=dummyStore')
      setDummystoer(data)
      } catch (err) {
        setErrorDummyStor(err.message || err.response.data)
      } finally{
        setIsLodingDummy(false)
      }
     }

     // getAllData: تجلب جميع المنتجات من جميع المتاجر
     // تجلب من: http://localhost:3000/Products (بدون فلتر)
     // تُستدعى تلقائيًا عند تحميل التطبيق وتُستخدم في: Shop.jsx
     const getAllData =  async()=>{
      try {
          setIsLodingAllData(true)
      const {data} = await axios.get('http://localhost:3000/Products')
      setAlldata(data)
      } catch (err) {
        setErrorAllData(err.message || err.response.data)
      } finally{
        setIsLodingAllData(false)
      }
     }

     // useEffect: يُستدعى مرة واحدة عند تحميل التطبيق لجلب جميع البيانات
     // يجلب بيانات المتجر الرئيسي، الوهمي، التجريبي، وجميع المنتجات
     // النتائج تُستخدم في: Productas.jsx، FakeStore.jsx، DummyStore.jsx، Shop.jsx
     useEffect(()=>{
       getMainStorData()
       getFakeStorData()
       getDummyStorData()
       getAllData()
     },[])

     // تمرير القيم عبر المزود (Provider) ليتم استخدامها في بقية أنحاء التطبيق
     // - fakeStor, isLodingFake, errorFakeStor: تُستخدم في FakeStore.jsx
     // - mainStor, isLoding, errorMainStor: تُستخدم في Productas.jsx
     // - dummyStor, isLodingDummy, errorDummyStor: تُستخدم في DummyStore.jsx
     // - alldata, isLodingAllData, errorAllData: تُستخدم في Shop.jsx
    return <displayContexet.Provider value={{
      fakeStor,isLodingFake,errorFakeStor,
      mainStor,isLoding,errorMainStor,
      dummyStor,isLodingDummy,errorDummyStor,
      alldata, isLodingAllData,errorAllData
    }}>
       {children}
    </displayContexet.Provider>
}
