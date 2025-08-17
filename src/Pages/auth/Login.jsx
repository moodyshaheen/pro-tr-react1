import React, { useContext, useState } from 'react'
import '../auth/auth.css'
import { useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import loginSchema from '../../Valiedations/login';
import { AuthContext } from '../../contexet/Authcontext';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate()
  const{loginHendeler, isloading} = useContext(AuthContext)
  const [errfirebathe , setfirebathe] = useState( null )

  const {register , handleSubmit , formState :{errors , isDirty ,isValid}} = useForm({
    resolver:zodResolver(loginSchema),
    mode:'all'
  })

  const RegistorSamitHendelar = async(data)=>{
    const respons = await loginHendeler(data)

    if(respons.success){
      navigate('/profile')
    }else{
      setfirebathe(respons.message)
    }
  }

  // شفرات Bootstrap المستخدمة في صفحة تسجيل الدخول:
  // نفس الشفرات المستخدمة في صفحة التسجيل (Register.jsx)
  // لمراجعة الشرح التفصيلي، انظر ملف Register.jsx

  return (
    <div className='auth continer'>
       <h2 className="text-center mb-5 my-5">
        YOUR <span style={{ color: "var(--main-color)" }}>CART</span>
      </h2>

      <div className="row">
        <div className="col-8 offset-2">
  <form  onSubmit={handleSubmit(RegistorSamitHendelar)} className='my-5 border px-5 py-4 border-dark border-2 rounded'>
     
     <p className="text-center h3 mb-2 text-primary"> Login </p>

  <div className="mb-3">
    <label htmlFor="emailadress" className="form-label">Email</label>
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
  {errfirebathe && <div className='alert alert-danger'>{errfirebathe}</div>}
  <button  disabled={!isDirty||!isValid}
   type="submit" className="btn btn-success w-25 " style={{width:'200px'}}
   >    
    {isloading ? 
      <div className="d-flex align-items-center justify-content-center">
        <div className="spinner-border spinner-border-sm me-2" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        Loading...
      </div> :
      'Login' 
    } 
  </button>
</form> 
        </div>


      </div>
    </div>
  )
}

export default Login