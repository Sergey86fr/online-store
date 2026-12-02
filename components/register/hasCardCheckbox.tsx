"use client";

import { ChangeEvent } from "react";
import CheckIcon from "../../public/images/icons/check-icon.svg";

interface IHasCardCheckboxProps {
  checked: boolean;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

const HasCardCheckbox = ({ checked, onChange }: IHasCardCheckboxProps) => {
  return (
    <div className="relative">
      <label className="cursor-pointer flex items-center" htmlFor="hasCard">
        <input
          className="opacity hidden"
          type="checkbox"
          id="hasCard"
          checked={checked}
          onChange={onChange}
        />
        <span
          className={`${checked ? "bg-(--color-secondary)" : "bg-white border border-[#BFBFBF]"} w-5 h-5 rounded  absolute flex justify-center items-center`}
        >
          <CheckIcon />
        </span>
        <span className="ml-6 text-[#8f8f8f]">У меня нет карты лояльности</span>
      </label>
    </div>
  );
};

export default HasCardCheckbox;
