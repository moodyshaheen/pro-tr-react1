// الواردات (Imports):
// - z: مكتبة Zod للتحقق من صحة البيانات (Schema Validation)
import * as z from "zod";

// مخطط التحقق من صحة بيانات تسجيل الدخول (Login Schema)
// يُستخدم في: Login.jsx مع react-hook-form و zodResolver
// الحقول المطلوبة:
export const loginSchema = z.object({
    // البريد الإلكتروني - يجب أن يكون موجود + صيغة بريد إلكتروني صحيحة
    emailadress: z.string().min(1, { message: 'email reqiared !' }).email({
        message: 'this email is not valied'
    }),
    
    // كلمة المرور - يجب أن تكون موجودة (طول 1 حرف على الأقل)
    Password: z.string().min(1, { message: 'Password is reqired !' })
})

export default loginSchema