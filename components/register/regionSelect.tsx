"use client"

import { ChangeEvent } from "react";
import Arrow from "../../public/images/icons/arrow-rigth.svg"
import { formStyles } from "./styles";

interface IRegionSelect {
    value: string;
    onChange: (e:ChangeEvent<HTMLSelectElement>) => void;
}

const RegionSelect = ({value, onChange}:IRegionSelect) => {
  return (
    <div>
         <label className={formStyles.label} htmlFor="region">Регион</label>
           <div className="relative">
             <select className={`outline-none appearance-none ${formStyles.input} shadow-[1px_2px_4px_0px_rgba(0,0,0,0.1)]`} value={value} onChange={onChange}  id="region">
            <option value="">Выберите регион</option>
            <option value="Bashkirskaya">Башкирская республика</option>
            <option value="Chelyabinskaya">Челябинская область</option>
         </select>
            <button className="absolute top-3 right-2  pointer-events-none"><Arrow className="rotate-90"/></button>
           </div>
    </div>
  )
}

export default RegionSelect