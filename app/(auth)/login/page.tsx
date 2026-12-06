"use client"

import PasswordInput from "@/components/register/passwordInput";
import PhoneInput from "@/components/register/phoneInput";
import { digitsOnly } from "@/lib/phone";
import { useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useState } from "react";
import X from "../../../public/images/icons/x.svg";
import Link from "next/link";



 export type LoginFormData = {
  phone: string;
  password: string;
};



 const initialState: LoginFormData = {
  phone: "",
  password: "",
};

const LoginPage = () => {
  const[loginFormData, setLoginFormData] = useState(initialState);
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{form?:string}>({});

  const handleChange = (
      e: ChangeEvent<HTMLInputElement>,
    ) => {
      const { id, value } = e.target;
  
      setLoginFormData((prev) => ({
        ...prev,
        [id]:value
      }))
    };
  
    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
  
  
       if (isSubmitting) return;
  
  
      const payload = {
        ...loginFormData,
        phone: digitsOnly(loginFormData.phone),
      }
  
      setIsSubmitting(true);
  
    try {
  
      const res = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      })

       const data = await res.json()
  
      if(!res.ok) {
        const message = data.message || data.error  || "Ошибка авторизации"
        throw new Error(message)
      }
  
      router.replace("/");
  
    } catch(error) {
           setErrors({form: error instanceof Error ? error.message : "Неизвестная ошибка"})
    } finally {
      setIsSubmitting(false);
    }
      
  
    };

  return (
   <div className="fixed inset-0 z-50 min-h-screen bg-[#FCD5BA] p-10 flex flex-col items-center justify-center">
      <div className="max-h-screen h-screen overflow-y-auto w-full  max-w-[687px] relative rounded-sm bg-white flex flex-col items-center">
        <h2 className="mt-10 lg:mt-18 text-foreground font-bold text-2xl">
          Авторизация
        </h2>
        <form className="w-full max-w-[552px]" onSubmit={handleSubmit}>
          <h3 className="text-lg font-bold text-foreground mt-10 text-center">
            Обязательные поля
          </h3>

          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 mt-6">
            <PhoneInput value={loginFormData.phone} onChangeValue={handleChange} />
         

         

         
            <PasswordInput
              id="password"
              label="Пароль"
              value={loginFormData.password}
              onChange={handleChange}
            />

          </div>
         
          

       
          <button type="submit" disabled={isSubmitting}>Войти</button>
          <span>Нет аккаунта?</span>
          {errors.form && (
  <p role="alert" className="mt-4 rounded bg-[#d80000] p-2 text-sm text-white">
    {errors.form}
  </p>
)}
          <Link href="/register">Зарегистрироваться</Link>
        </form>
    
        <button className="absolute flex items-center justify-center top-0 right-0 rounded-sm w-10 h-10 bg-[#F3F2F1]">
          <X width={24} heigth={24} />
        </button>
      </div>
    </div>
  )
}

export default LoginPage
