import {  RegisterErrors, RegisterFormData } from "@/app/(auth)/register/page";
import { validateBirthday, validateCard, validateConfirmPassword, validateEmail, validatePassword, validatePerson, validatePhone } from "./validators";

// interface IValidateRegisterForm {
//  phone: string;
//  surname: string;
//  name: string;
//  password: string;
//  confirmPassword: string;
//  birthday: string;
//  region: string;
//  location: string;
//  gender: string;
//  card: string;
//  email: string;
//  hasCard: boolean;
// }


export const validateRegisterForm = (form:RegisterFormData):RegisterErrors => {
   const errors:RegisterErrors = {};


    if (!form.phone) errors.phone = "Введите телефон";
  if (!form.surname.trim()) errors.surname = "Введите фамилию";
  if (!form.name.trim()) errors.name = "Введите имя";
  if (!form.password) errors.password = "Введите пароль";
  if (!form.confirmPassword) {
    errors.confirmPassword = "Повторите пароль";
  }
  if (!form.birthday) errors.birthday = "Укажите дату рождения";
  if (!form.region) errors.region = "Выберите регион";
  if (!form.location) errors.location = "Выберите город";
  if (!form.gender) errors.gender = "Укажите пол";

   const phoneError = validatePhone(form.phone);
   if(phoneError) errors.phone = phoneError

  
  const surnameError = validatePerson(form.surname);
  if (surnameError) errors.surname = surnameError;


  const nameError = validatePerson(form.name);
  if (nameError) errors.name = nameError;

  
  const passwordError = validatePassword(form.password);
  if (passwordError) errors.password = passwordError;


  const confirmError = validateConfirmPassword(
    form.confirmPassword,
    form.password
  );
  if (confirmError) errors.confirmPassword = confirmError;

 
  const birthdayError = validateBirthday(form.birthday);

  if (birthdayError) {
    errors.birthday = birthdayError
      
  }

 
  if (!form.region) {
    errors.region = "Выберите регион";
  }

 
  if (!form.location) {
    errors.location = "Выберите город";
  }

 
  if (!form.gender) {
    errors.gender = "Укажите пол";
  }

 
  const emailError = validateEmail(form.email);
  if (emailError) errors.email = emailError;

 
  if (!form.hasCard) {
    const cardError = validateCard(form.card);
    if (cardError) errors.card = cardError;
  }

  if(Object.keys(errors).length > 0) {
    errors.form= "Заполните все поля корректно"
  }

   return errors
}