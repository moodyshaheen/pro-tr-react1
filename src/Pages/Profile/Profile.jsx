import React, { useContext } from 'react'
import LotyHendeler from '../../Common/LotiyHendelar/lotyHendeler'
import { AuthContext } from '../../contexet/Authcontext'
import { Navigate } from 'react-router-dom'

function Profile() {
  const { lodingdisplaycurrentData, currentuser, authUser } = useContext(AuthContext)

  const formatDateTime = (value) => {
    if (!value) return '-'
    if (typeof value.toDate === 'function') return value.toDate().toLocaleString()
    if (value.seconds) return new Date(value.seconds * 1000).toLocaleString()
    if (value instanceof Date) return value.toLocaleString()
    return String(value)
  }

  const getInitials = () => {
    const first = currentuser?.firstName?.[0] || ''
    const last = currentuser?.LastName?.[0] || ''
    const initials = `${first}${last}`.toUpperCase()
    return initials || '?'
  }

  if (lodingdisplaycurrentData ) {
    return <LotyHendeler status="page" />
  }

  // شفرات Bootstrap المستخدمة:
  // container: حاوي Bootstrap بعرض متجاوب
  // my-5: هامش علوي وسفلي بحجم 5
  // row: صف في نظام الشبكة
  // justify-content-center: توسيط المحتوى أفقياً
  // col-md-8: عرض 8 أعمدة في الشاشات المتوسطة وأكبر
  // col-lg-6: عرض 6 أعمدة في الشاشات الكبيرة وأكبر
  // alert: صندوق تنبيه
  // alert-warning: تنبيه أصفر للتحذير
  // mb-0: إزالة الهامش السفلي
  // card: مكون البطاقة في Bootstrap
  // shadow-sm: تأثير ظل صغير
  // card-body: منطقة محتوى البطاقة
  // d-flex: عرض مرن (flexbox)
  // align-items-center: محاذاة عمودية في المنتصف
  // justify-content-between: توزيع المساحة بين العناصر
  // mb-4: هامش سفلي بحجم 4
  // card-title: تنسيق عنوان البطاقة
  // rounded-circle: شكل دائري
  // bg-primary: خلفية زرقاء أساسية
  // text-white: لون النص أبيض
  // justify-content-center: محاذاة أفقية في المنتصف
  // dl: قائمة وصف
  // dt: مصطلح الوصف
  // dd: تعريف الوصف
  // col-sm-4: عرض 4 أعمدة في الشاشات الصغيرة وأكبر
  // col-sm-8: عرض 8 أعمدة في الشاشات الصغيرة وأكبر
  
  if (!currentuser && !lodingdisplaycurrentData) {
    return <Navigate to={'/login'}/>
  }

  return (
    <div className='container my-5'>
      <div className='row justify-content-center'>
        <div className='col-md-8 col-lg-6'>
          <div className='card shadow-sm'>
            <div className='card-body'>
              <div className='d-flex align-items-center justify-content-between mb-4'>
                <h5 className='card-title mb-0'>Profile</h5>
                {authUser?.photoURL ? (
                  <img src={authUser.photoURL} alt='Avatar' className='rounded-circle' style={{ width: 48, height: 48, objectFit: 'cover' }} />
                ) : (
                  <div className='rounded-circle bg-primary text-white d-flex align-items-center justify-content-center' style={{ width: 48, height: 48, fontWeight: 600 }}>
                    {getInitials()}
                  </div>
                )}
              </div>

              <dl className='row mb-0'>
                <dt className='col-sm-4'>First Name</dt>
                <dd className='col-sm-8'>{currentuser.firstName || '-'}</dd>

                <dt className='col-sm-4'>Last Name</dt>
                <dd className='col-sm-8'>{currentuser.LastName || '-'}</dd>

                <dt className='col-sm-4'>Email</dt>
                <dd className='col-sm-8'>{currentuser.emailadress || '-'}</dd>

                <dt className='col-sm-4'>Phone</dt>
                <dd className='col-sm-8'>{currentuser.phoneNumber || '-'}</dd>

                <dt className='col-sm-4'>Created At</dt>
                <dd className='col-sm-8'>{formatDateTime(currentuser.createdAt)}</dd>

                <dt className='col-sm-4'>Updated At</dt>
                <dd className='col-sm-8'>{formatDateTime(currentuser.updatedAt)}</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile