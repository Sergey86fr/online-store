"use client"

import { ChangeEvent } from "react";
import { formStyles } from "./styles";

interface IEmailInputProps {
    value: string;
    onChange: (e:ChangeEvent<HTMLInputElement>) => void;
}

const EmailInput = ({value, onChange}:IEmailInputProps) => {
  return (
    <div>
        <label className={formStyles.label} htmlFor="email">E-mail</label>
        <input className={formStyles.input} id="email" placeholder="index@gmail.com" value={value} onChange={onChange} type="email" />
    </div>
  )
}

export default EmailInput