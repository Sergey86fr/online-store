"use client"

import { ChangeEvent, useState } from "react";
import { formStyles } from "./styles";
import EyeIcon from "../../public/images/icons/eye.svg"
import EyeOffIcon  from "../../public/images/icons/eye-off.svg"



interface IPasswordInputProps {
    id:string;
    label: string;
    value: string;
    onChange:(e: ChangeEvent<HTMLInputElement>) => void;
    // showPassword: boolean;
    // togglePasswordVisibility: () => void;
//     compareWith?: string;
}

const PasswordInput = ({id, label, value,onChange}:IPasswordInputProps) => {
    const [showPassword, setShowPassword] = useState(false);
  return (
    <div>
        <label className={formStyles.label} htmlFor={id}>{label}</label>
        <div className="relative">

        <input className={`${formStyles.input} w-full`} id={id} type={showPassword? "text" : "password"} value={value} onChange={onChange} />
        <button type="button" className="absolute top-2 right-2" onClick={() => setShowPassword((prev) => !prev)}>{showPassword?<EyeIcon /> :  <EyeOffIcon/> }</button>
        </div>
    </div>
  )
}

export default PasswordInput

