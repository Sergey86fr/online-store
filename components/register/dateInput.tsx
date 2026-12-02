"use client";

import { ChangeEvent, useRef} from "react";
import Calendar from "../../public/images/icons/calendar.svg";
import { formStyles } from "./styles";
import { validateBirthday } from "@/lib/validation/validators";

interface IDateInputProps {
  value: string;
  onChange: (value: string) => void;
}

const DateInput = ({ value, onChange }: IDateInputProps) => {
  // const [error, setError] = useState<string | null>(null);
  // const [isoDate, setIsoDate] = useState("");

  const hiddenDateRef = useRef<HTMLInputElement | null>(null);

  

  const toISODate = (date: string) => {
    if (!/^\d{2}\.\d{2}\.\d{4}$/.test(date)) {
      return "";
    }

    const [day, month, year] = date.split(".");
    const parsed = new Date(
      Number(year),
      Number(month) - 1,
      Number(day)
    );

     if (
      parsed.getDate() !== Number(day) ||
      parsed.getMonth() !== Number(month) - 1 ||
      parsed.getFullYear() !== Number(year)
    ) {
      return "";
    }

    return `${year}-${month}-${day}`;
  };

   const isoDate = toISODate(value);


   const formatDate = (date: string) => {
    const cleaned = date.replace(/\D/g, "");
    let formatted = "";

    if (cleaned.length > 0) {
      formatted += `${cleaned.slice(0, 2)}`;
    }
    if (cleaned.length > 2) {
      formatted += `.${cleaned.slice(2, 4)}`;
    }
    if (cleaned.length > 4) {
      formatted += `.${cleaned.slice(4, 8)}`;
    }
    return formatted;
  };
  

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const formattedDate = formatDate(e.target.value);
    // const validation = validateBirthday(formattedDate);
    // setError(validation.error || null);
    onChange(formattedDate);
    // const [day, mouth, year] = formattedDate.split(".");
    // setIsoDate(`${year}-${mouth.padStart(2,'0')}-${day.padStart(2,'0')}`);
  };

  const handlePickerChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    // setIsoDate(val);

     if (!val) return;
  
      const [year, month, day] = val.split("-");
      const formatted = `${day}.${month}.${year}`;
      // const validation = validateBirthday(formatted);
      // setError(validation.error || null);
      onChange(formatted);
    
  };

  const openCalendar = () => {
    const picker = hiddenDateRef.current;
    if (!picker) return;
    try {
      picker.showPicker();
    } catch {
      picker.focus();
      picker.click();
    }
  };

  return (
    <div>
      <label className={formStyles.label} htmlFor="birthday">Дата рождения</label>
      <div className="relative">
      <input
      className={formStyles.input}
        id="birthday"
        type="text"
        inputMode="numeric"
        value={value}
        placeholder="дд.мм.гггг"
        onChange={handleInputChange}
        maxLength={10}
      />
      <input
        value={isoDate}
        ref={hiddenDateRef}
        onChange={handlePickerChange}
        type="date"
        className="opacity-0 absolute left-[40%] pointer-events-none"
      />
      <button
        onClick={openCalendar}
        aria-label="открыть календарь"
        type="button"
        className="absolute top-2 right-2"
      >
        <Calendar />
      </button>

      </div>
      {/* {error && <span className="text-red-500 text-sm">{error}</span>} */}
    </div>
  );
};

export default DateInput;
