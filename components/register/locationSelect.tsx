"use client"

import { ChangeEvent } from "react";
import Arrow from "../../public/images/icons/arrow-rigth.svg"
import { formStyles } from "./styles";

interface ILocationSelect {
    value: string;
    onChange: (e:ChangeEvent<HTMLSelectElement>) => void;
}

const LocationSelect = ({value, onChange}:ILocationSelect) => {
   

   

  return (
    <div>
         <label className={formStyles.label} htmlFor="location">Населенный пункт</label>
           <div className="relative">
             <select 
          className={`outline-none appearance-none ${formStyles.input} shadow-[1px_2px_4px_0px_rgba(0,0,0,0.1)]`} value={value} onChange={onChange}  id="location">
            <option value="">Выберите</option>
            <option value="Magnitogorsk">Магнитогорск</option>
            <option value="Beloretsk">Белорецк</option>
         </select>
            <button className="absolute top-3 right-2  pointer-events-none"><Arrow className= "rotate-90"/></button>
           </div>
    </div>
  )
}

export default LocationSelect