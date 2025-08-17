import React, { useContext, useState } from 'react'
import '../auth/auth.css'
import { useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import registorSchema from '../../Valiedations/register';
import { AuthContext } from '../../contexet/Authcontext';
import { useNavigate } from 'react-router-dom';


function Register() {
  const navigate = useNavigate()
   const{registerHendeler, isloading} = useContext(AuthContext)
   const [errfirebathe , setfirebathe] = useState( null )

  const {register , handleSubmit , formState :{errors , isDirty ,isValid}} = useForm({
    resolver:zodResolver(registorSchema),
    mode:'all'
  })

  

  const RegistorSamitHendelar = async(data)=>{
    const respons = await registerHendeler(data)

    if(respons.success){
      navigate('/profile')
    }else{
      setfirebathe(respons.message)
    }
  }


  // شفرات Bootstrap المستخدمة:
  // container: حاوي Bootstrap بعرض متجاوب
  // row: ينشئ صف في نظام الشبكة
  // col-8: يأخذ 8 أعمدة من أصل 12 (ثلثي العرض)
  // offset-2: يضيف إزاحة عمودين للتوسيط
  // my-5: هامش علوي وسفلي بحجم 5 (3rem)
  // border: يضيف حدود حول العنصر
  // px-5: حشو يمين ويسار بحجم 5
  // py-4: حشو علوي وسفلي بحجم 4
  // border-dark: حدود بلون داكن
  // border-2: عرض الحدود 2px
  // rounded: زوايا مدورة
  // text-center: محاذاة النص في المنتصف
  // h3: حجم خط مثل عنوان h3
  // mb-2: هامش سفلي بحجم 2
  // text-primary: لون النص الأزرق الأساسي
  // mb-3: هامش سفلي بحجم 3
  // form-label: تنسيق تسمية النماذج في Bootstrap
  // form-control: تنسيق حقل الإدخال بعرض كامل
  // is-invalid: حدود حمراء لأخطاء التحقق
  // invalid-feedback: تنسيق رسالة الخطأ
  // alert: صندوق تنبيه
  // alert-danger: تنبيه أحمر للأخطاء
  // btn: تنسيق الزر
  // btn-success: زر أخضر للنجاح
  // w-25: عرض 25%
  // d-flex: عرض مرن (flexbox)
  // align-items-center: محاذاة عمودية في المنتصف
  // justify-content-center: محاذاة أفقية في المنتصف
  // spinner-border: دائرة دوارة للتحميل
  // spinner-border-sm: حجم صغير للدائرة الدوارة
  // me-2: هامش النهاية بحجم 2
  // visually-hidden: مخفي بصرياً لكن متاح لقارئات الشاشة
  
  return (
    <div className='auth continer'>
       <h2 className="text-center mb-5 my-5">
        YOUR <span style={{ color: "var(--main-color)" }}>CART</span>
      </h2>

      <div className="row">
        <div className="col-8 offset-2">
  <form  onSubmit={handleSubmit(RegistorSamitHendelar)} className='my-5 border px-5 py-4 border-dark border-2 rounded'>
     
     <p className="text-center h3 mb-2 text-primary"> Register </p>

  <div className="mb-3">
    <label htmlFor="firstName" className="form-label">Firest Name</label>
    <input {...register('firstName')}
     type="text" className={`form-control ${errors.firstName ? 'is-invalid' : ''} `} id="firstName" />
     {errors.firstName && <div className='invalid-feedback'>{ errors.firstName?.message }</div>}
  </div>
   
   <div className="mb-3">
    <label htmlFor="Last Name" className="form-label">Last Name</label>
    <input {...register('LastName')}
     type="text" className={`form-control ${errors.LastName ? 'is-invalid' : ''} `} id="Last Name" />
     {errors.LastName && <div className='invalid-feedback'>{ errors.LastName?.message }</div>}
  </div>
 <div className="mb-3">
    <label htmlFor="phoneNumber" className="form-label">Phone Number</label>
    <input {...register('phoneNumber')}
     type="number" className={`form-control ${errors.phoneNumber ? 'is-invalid' : ''} `} id="phoneNumber" />
     {errors.phoneNumber && <div className='invalid-feedback'>{ errors.phoneNumber?.message }</div>}
  </div>
  <div className="mb-3">
    <label htmlFor="emailadress" className="form-label">Email-adress</label>
    <input {...register('emailadress')}
     type="email" className={`form-control ${errors.emailadress ? 'is-invalid' : ''} `} id="emailadress" />
     {errors.emailadress && <div className='invalid-feedback'>{ errors.emailadress?.message }</div>}
  </div>
  <div className="mb-3">
    <label htmlFor="Password" className="form-label">Password</label>
    <input {...register('Password')}
    type="password" className={`form-control ${errors.Password ? 'is-invalid' : ''} `} id="Password" />
    {errors.Password && <div className='invalid-feedback'>{ errors.Password?.message }</div>}
  </div>
  <div className="mb-3">
    <label htmlFor="ConiForm-Pass" className="form-label">ConiForm-Pass</label>
    <input {...register('ConiFormPass')}
     type="password" className={`form-control ${errors.ConiFormPass ? 'is-invalid' : ''} `} id="ConiForm-Pass" />
     {errors.ConiFormPass && <div className='invalid-feedback'>{ errors.ConiFormPass?.message }</div>}
  </div>
   {errfirebathe && <div className='alert alert-danger'>{errfirebathe}</div>}
   
  <button  disabled={!isDirty||!isValid||isloading}
   type="submit" className="btn btn-success w-25 " style={{width:'200px'}}>    
    {isloading ? 
      <div className="d-flex align-items-center justify-content-center">
        <div className="spinner-border spinner-border-sm me-2" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        Loading...
      </div> :
      'Submit' 
    } 
  </button>
</form> 
        </div>
      </div>
    </div>
  )
}

export default Register