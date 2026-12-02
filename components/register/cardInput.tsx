"use client"

import { InputMask } from "@react-input/mask"
import { formStyles } from "./styles"
import { ChangeEvent } from "react";

interface ICardInputProps {
    value: string;
    onChange: (e:ChangeEvent<HTMLInputElement>) => void;
    disabled:boolean;
}

const CardInput = ({value, onChange, disabled}:ICardInputProps) => {
  return (
    <div>
        <label className={formStyles.label} htmlFor="card">Номер карты</label>
        <InputMask disabled={disabled} id="card" value={value} replacement = { { _:/\d/  } } inputMode="numeric"  onChange={onChange} placeholder={disabled?"": "0000 0000 0000 0000"} mask="____ ____ ____ ____" className={`${formStyles.input} ${
          disabled ? "bg-[#f3f2f1] cursor-not-allowed" : ""
        }`} />
    </div>
  )
}

export default CardInput