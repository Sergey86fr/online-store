'use client'

import { ChangeEvent } from "react";
import { formStyles } from "./styles";


interface IPersonInputProps {
    value: string;
    id: string;
    label: string;
    onChange: (e:ChangeEvent<HTMLInputElement>) => void;

}

const PersonInput = ({value, id, label, onChange}:IPersonInputProps) => {
  return (
    <div >
        <label className={formStyles.label} htmlFor={id}>{label}</label>
        <input className={formStyles.input} type="text" id={id} onChange={onChange} value={value} />
    </div>
  )
}

export default PersonInput