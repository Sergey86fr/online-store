"use client"

interface IGenderSelectProps {
    value: string;
    onChange: (gender:string) => void;
}

const GenderSelect = ({value, onChange}:IGenderSelectProps) => {
     const genders = [
    { id: "male", label: "Мужской" },
    { id: "female", label: "Женский" },
  ];
  return (
    <div>
        <p className="text-[#8F8F8F] font-regular text-base">Пол</p>

        <div className="bg-[#f3f2f1] flex gap-1 h-10 rounded-sm p-1">
            {genders.map((gender) => (
            <label className={`flex flex-1 justify-center items-center rounded-sm ${value===gender.id? "bg-(--color-secondary) text-white": ""}`} key={gender.id}>{gender.label}
            <input className="hidden opacity-0"  type="radio" checked={value===gender.id} value={value} onChange={() => onChange(gender.id)} />
            </label>
            

        ))}
        </div>
    </div>
  )
}

export default GenderSelect