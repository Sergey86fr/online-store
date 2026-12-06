"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import X from "../../../public/images/icons/x.svg";
import PhoneInput from "@/components/register/phoneInput";
import PersonInput from "@/components/register/personInput";
import PasswordInput from "@/components/register/passwordInput";
import DateInput from "@/components/register/dateInput";
import Tooltip from "@/components/register/tooltip";
import RegionSelect from "@/components/register/regionSelect";
import LocationSelect from "@/components/register/locationSelect";
import GenderSelect from "@/components/register/genderSelect";
import CardInput from "@/components/register/cardInput";
import EmailInput from "@/components/register/emailInput";
import HasCardCheckbox from "@/components/register/hasCardCheckbox";
import {
  validateBirthday,
  validateCard,
  validateConfirmPassword,
  validateEmail,
  validatePassword,
  validatePerson,
  validatePhone,
} from "@/lib/validation/validators";
import { validateRegisterForm } from "@/lib/validation/validateRegisterForm";
import Link from "next/link";
import { toISODate } from "@/lib/date";
import { digitsOnly } from "@/lib/phone";
import { useRouter } from "next/navigation";


export type RegisterFormData = {
  phone: string;
  surname: string;
  name: string;
  password: string;
  confirmPassword: string;
  birthday: string;
  region: string;
  location: string;
  gender: string;
  card: string;
  email: string;
  hasCard: boolean;
};

export type RegisterErrors = Partial<Record<keyof RegisterFormData, string>> & {
  form?: string;
};

export const initialState: RegisterFormData = {
  phone: "",
  surname: "",
  name: "",
  password: "",
  confirmPassword: "",
  birthday: "",
  region: "",
  location: "",
  gender: "male",
  card: "",
  email: "",
  hasCard: false,
};

const Register = () => {
  const [formData, setFormData] = useState(initialState);

  const [errors, setErrors] = useState<RegisterErrors>({});
  const [submitted, setSubmitted] = useState(false);
  
  const router = useRouter();
const [isSubmitting, setIsSubmitting] = useState(false);
  // console.log(formData,'test');
  

  // const [phoneTouched, setPhoneTouched] = useState(false);   // поле трогали
  // const [submitted, setSubmitted] = useState(false);          // форму отправляли

  // const extraPhoneDigits = (value:string) => {
  //     let digits = value.replace(/\D/g, "")
  //   if(digits.startsWith("7") || digits.startsWith("8") || digits.length === 11 ) {
  //     digits =digits.slice(1)
  //   }
  //   return digits.slice(0,10)
  // }

  // const handleChangePhone = (e:ChangeEvent<HTMLInputElement>) => {
  //   const digits = extraPhoneDigits(e.target.value)
  //   setFormData((prev) => ({...prev, phone:digits}))
  // }

  // const isValidPassword = () => {
  //   return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/.test(formData.password);
  // }

  const getFieldValidators = (data: RegisterFormData) => ({
    phone: () => validatePhone(data.phone),
    surname: () => validatePerson(data.surname),
    name: () => validatePerson(data.name),
    password: () => validatePassword(data.password),
    confirmPassword: () =>
      validateConfirmPassword(data.confirmPassword, data.password),
    birthday: () => validateBirthday(data.birthday),
    email: () => validateEmail(data.email),
    card: () => validateCard(data?.card),
    region: () => (data.region ? null : "Выберите регион"),
    location: () => (data.location ? null : "Выберите город"),
  });

  const handleFieldChange = (
    field: keyof RegisterFormData,
    value: string | boolean,
  ) => {
    const nextData = {
      ...formData,
      [field]: value,
      ...(field === "hasCard" && value === true ? { card: "" } : {}),
    };

    setFormData(nextData);

    if (submitted) {
      const validationErrors = validateRegisterForm(nextData);
      delete validationErrors.form
      setErrors(validationErrors);
      return;
    }

    const validators = getFieldValidators(nextData);

    const fieldsToValidate: (keyof RegisterFormData)[] = [field];

    if (field === "password") {
      fieldsToValidate.push("confirmPassword");
    }

    setErrors((prev) => {
      const updated = { ...prev };

      fieldsToValidate.forEach((key) => {
        const validator = validators[key as keyof typeof validators];

        if (!validator) return;

        const error = validator();

        if (error) {
          updated[key] = error;
        } else {
          delete updated[key];
        }
      });

      return updated;
    });
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { id, type } = e.target;
    const value = type === "checkbox" ? e.target.checked : e.target.value;

    handleFieldChange(id as keyof RegisterFormData, value);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();


     if (isSubmitting) return;


    setSubmitted(true);

    const validationErrors = validateRegisterForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).some((key) => key !== "form")) return;

    const payload = {
     phone: digitsOnly(formData.phone),
    surname: formData.surname,
    name: formData.name,
    password: formData.password,
    birthday: toISODate(formData.birthday),
    region: formData.region,
    location: formData.location,
    gender: formData.gender,
    card: formData.card,
    email: formData.email,
    hasCard: formData.hasCard,
    }

    setIsSubmitting(true);

  try {

    const res = await fetch("/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    })

    if(!res.ok) {
      const data = await res.json()
      const message = data.message || data.error  || "Ошибка регистрации"
        setErrors({form:message})
        return;
    }

    router.replace("/login");

  } catch {
         setErrors({form: "Ошибка сети. Попробуйте позже."})
  } finally {
    setIsSubmitting(false);
  }
    

  };

  return (
    <div className="fixed inset-0 z-50 min-h-screen bg-[#FCD5BA] p-10 flex flex-col items-center justify-center">
      <div className="max-h-screen h-screen overflow-y-auto w-full  max-w-[687px] relative rounded-sm bg-white flex flex-col items-center">
        <h2 className="mt-10 lg:mt-18 text-foreground font-bold text-2xl">
          Регистрация
        </h2>
        <form className="w-full max-w-[552px]" onSubmit={handleSubmit}>
          <h3 className="text-lg font-bold text-foreground mt-10 text-center">
            Обязательные поля
          </h3>

          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 mt-6">
            <PhoneInput value={formData.phone} onChangeValue={handleChange} />
            {errors.phone && (
              // <span className="text-red-500 text-sm">{phoneError}</span>
              <Tooltip text={errors.phone} />
            )}

            <PersonInput
              id="surname"
              label="Фамилия"
              value={formData.surname}
              onChange={handleChange}
            />

            {errors.surname && <Tooltip text={errors.surname} />}

            <PersonInput
              id="name"
              label="Имя"
              value={formData.name}
              onChange={handleChange}
            />

            {errors.name && <Tooltip text={errors.name} />}

            <DateInput
              value={formData.birthday}
              onChange={(value) => handleFieldChange("birthday", value)}
            />

            {errors.birthday && <Tooltip text={errors.birthday} />}

            <PasswordInput
              id="password"
              label="Пароль"
              value={formData.password}
              onChange={handleChange}
              // showPassword={showPassword}
              // togglePasswordVisibility={() => setShowPassword((prev) => !prev)}
            />

            {errors.password && <Tooltip text={errors.password} />}

            <PasswordInput
              id="confirmPassword"
              label="Повторите пароль"
              value={formData.confirmPassword}
              onChange={handleChange}
              // showPassword={showPassword}
              // togglePasswordVisibility={() => setShowPassword((prev) => !prev)}
            />

            {errors.confirmPassword && (
              <Tooltip text={errors.confirmPassword} />
            )}

            <RegionSelect value={formData.region} onChange={handleChange} />

            {errors.region && <Tooltip text={errors.region} />}

            <LocationSelect value={formData.location} onChange={handleChange} />

            {errors.location && <Tooltip text={errors.location} />}

            <GenderSelect
              value={formData.gender}
              onChange={(gender) => {
                setFormData((prev) => ({ ...prev, gender }));
              }}
            />
          </div>
          <h3 className="text-lg font-bold text-foreground mt-10 text-center">
            Необязательные поля
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 mt-6">
            <CardInput
              value={formData.card}
              onChange={handleChange}
              disabled={formData.hasCard}
            />
            <EmailInput value={formData.email} onChange={handleChange} />
            {errors.email && <Tooltip text={errors.email} />}

            <HasCardCheckbox
              checked={formData.hasCard}
              onChange={handleChange}
            />
          </div>

          {errors.form && <Tooltip text={errors.form} />}

          <button type="submit" disabled={isSubmitting}>Зарегистрироваться</button>
          <Link href={"/login"}>Авторизоваться</Link>
        </form>
        <button className="absolute flex items-center justify-center top-0 right-0 rounded-sm w-10 h-10 bg-[#F3F2F1]">
          <X width={24} heigth={24} />
        </button>
      </div>
    </div>
  );
};

export default Register;
