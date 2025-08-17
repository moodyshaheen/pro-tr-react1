// الواردات (Imports):
// - z: مكتبة Zod للتحقق من صحة البيانات (Schema Validation)
import * as z from "zod";

// مخطط التحقق من صحة بيانات التسجيل (Registration Schema)
// يُستخدم في: Register.jsx مع react-hook-form و zodResolver
// الحقول المطلوبة:
export const registorSchema = z.object({
    // الاسم الأول - يجب أن يكون نص بطول 2 أحرف على الأقل
    firstName: z.string().min(2, { message: 'Firest name is reqiared !' }),
    
    // اسم العائلة - يجب أن يكون نص بطول 2 أحرف على الأقل
    LastName: z.string().min(2, { message: 'Last Name is reqiared !' }),
    
    // رقم الهاتف - يجب أن يكون نص بطول 2 أحرف على الأقل + يتطابق مع نمط الهاتف المصري
    // النمط: يبدأ بـ 01 متبوع بـ 0 أو 1 أو 2 أو 5 متبوع بـ 8 أرقام
    phoneNumber: z.string().min(2, { message: 'phone Number is reqiared !' })
        .regex(/^01[0-25][0-9]{8}$/, { message: 'This number is not valied , number should be like this 01245649656' }),
    
    // البريد الإلكتروني - يجب أن يكون موجود + صيغة بريد إلكتروني صحيحة
    emailadress: z.string().min(1, { message: 'email reqiared !' }).email({message:  'this email is not valied' }),
    
    // كلمة المرور - يجب أن تكون بطول 5 أحرف على الأقل + تحتوي على حرف خاص واحد على الأقل
    Password: z.string().min(5, { message: 'Password must be 5 chr !' }).regex(/.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-].*/, {
        message: "Password must contain at least one special character"
    }),
    
    // تأكيد كلمة المرور - يجب أن يكون موجود + يتطابق مع كلمة المرور
    ConiFormPass: z.string().min(2, { message: 'ConiForm Pass is reqiared !' }),
})
// التحقق الإضافي: تأكد أن كلمة المرور وتأكيدها متطابقان
// إذا لم يتطابقا، تعرض رسالة خطأ على حقل ConiFormPass
.refine(same => same.Password === same.ConiFormPass, {
    message: 'pass is same conpass', 
    path: 'ConiFormPass'
})

export default registorSchema