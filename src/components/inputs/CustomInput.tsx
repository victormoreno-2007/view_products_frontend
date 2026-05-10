import type React from "react";

interface CustomInputProps{
    type: string;
    placeholder: string;
    value:string;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}


const CustomInput = ({ type, placeholder, value, onChange }: CustomInputProps) => {
    return(
        <input  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        />
    )
}

export default CustomInput;