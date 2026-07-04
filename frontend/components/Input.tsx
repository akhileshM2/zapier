"use client";

export const Input = ({label, placeholder, onChange, type = "text"}: {
    label: string,
    placeholder: string,
    onChange: (e: any) => void,
    type?: "text" | "password"
}) => {
    return (
        <div>
            <div className="text-md pb-1 pt-2">
                *<label>{label}</label>
            </div>
            <div className="text-center">
                <input className="w-full border border-gray-400 rounded px-4 py-2 w-80 border-black" type={type} placeholder={placeholder} onChange={onChange} />
            </div>
        </div>
    )
}