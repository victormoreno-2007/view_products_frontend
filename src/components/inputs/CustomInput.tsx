import type React from "react";

interface CustomInputProps{
    type: string;
    placeholder: string;
    value:string;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}


const CustomInput = ({ type, placeholder, value, onChange }: CustomInputProps) => {
    return(
        <input  
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-[#111827] shadow-[0_10px_30px_rgba(15,23,42,0.06)] outline-none transition-all duration-300 placeholder:text-[#A0AEC0] hover:border-[#2CAAFF]/60 focus:border-[#2CAAFF] focus:ring-4 focus:ring-[#2CAAFF]/15"
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        />
    )
}

export default CustomInput;