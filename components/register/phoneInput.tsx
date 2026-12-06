"use client"

import { InputMask } from "@react-input/mask";
import { ChangeEvent } from "react";
import { formStyles } from "./styles";

interface IPhoneInputProps {
    value: string;
    onChangeValue: (e:ChangeEvent<HTMLInputElement>) => void;
    // onBlur?: () => void;
}



const PhoneInput = ({value, onChangeValue}:IPhoneInputProps) => {
    

        
  return (
    <div>
         <label className={formStyles.label} htmlFor="phone">Телефон</label>
              {/* <input value={value} onChange={onChangeValue}  placeholder="+7-(___)-___-__-__" id="phone" type="tel" inputMode="numeric" /> */}
              <InputMask className={formStyles.input}  value={value}  onChange={onChangeValue} mask="+7 (___) ___-__-__"  replacement = { { _:/\d/  } } id="phone" type="tel" inputMode="numeric" showMask={true} onFocus={(e) => {
          if (e.target.value === "+7") {
            e.target.setSelectionRange(2, 2);
          }
         }}
          />
    </div>
  )
}

export default PhoneInput