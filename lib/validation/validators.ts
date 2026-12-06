import { unformat } from "@react-input/mask";

export const validatePhone = (value: string): string | null => {
    const digits = unformat(value, {
      mask: "+7 (___) ___-__-__",
      replacement: { _: /\d/ },
    });

    // Убираем ведущую 7, оставляем только 10 цифр местного номера
    // const local = digits.startsWith("7") ? digits.slice(1) : digits;

    // Правило 1: количество цифр
    if (digits.length < 10) {
      return "Введите номер полностью (10 цифр)";
    }

    // Правило 2: после 7 должна идти 9 или 4
    const firstDigit = digits[0];
    if (firstDigit !== "9" && firstDigit !== "4") {
      return "Некорректный номер";
    }

    return null; // Валидация пройдена
  };
  

  export const validatePerson = (value: string): string | null => {
  if (!value.trim()) {
    return "Поле обязательно для заполнения";
  }

  if (!/^[а-яА-ЯёЁa-zA-Z-]{2,}$/.test(value.trim())) {
    return "Введите минимум 2 буквы";
  }

  return null;
};


// const PASSWORD_RE = /^(?=.*[a-z])(?=.*\d).{6,}$/;

  export const validatePassword = (value: string) => {
    if (value.length === 0) return null;
    if (!/^(?=.*[a-z])(?=.*\d).{6,}$/.test(value)) {
      return "Пароль должен содержать: 6+ символов на латинице и цифры";
    }
    return null;
  };

  export const validateConfirmPassword = (value: string, password: string) => {
    if (value.length > 0 && password.length > 0 && value !== password) {
      return "Пароли не совпадают";
    }
    return null;
  };


  export const validateEmail = (
  value: string
): string | null => {
  if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return "Некорректный email";
  }

  return null;
};

export const validateCard = (
  value: string
): string | null => {
 if (!value) return null;

  if (!/^\d{16}$/.test(value.replace(/\s/g, ""))) {
    return "Номер карты должен содержать 16 цифр";
  }

  return null;
};

export const validateBirthday = (dateStr: string): string|null => {
    if (!dateStr || dateStr.length < 10) {
      return "Введите полную дату в формате дд.мм.гггг";
    
    }

    const [day, month, year] = dateStr.split(".").map(Number);

    const date = new Date(year, month - 1, day);

    const today = new Date();

    const minDate = new Date(1900, 0, 1);

    const maxDate = new Date();
    maxDate.setFullYear(maxDate.getFullYear() - 14);

    if (
      date.getDate() !== day ||
      date.getMonth() !== month - 1 ||
      date.getFullYear() !== year
    ) {
      return  "Некорректная дата" ;
    }

    if (date < minDate) {
      return  "Дата не может быть раньше 1900 года" ;
    }

    if (date > today) {
      return  "Дата не может быть в будущем" ;
    }

    if (date > maxDate) {
      return  "Вам должно быть не меньше 14 лет" ;
    }

    return null;
  };