import { useState } from "react";
export default function Input({label, placeholder, type, name, initialValue}) {
    const [value, setValue] = useState(initialValue || "");
    
    function handleChange(e) {
        setValue(e.target.value);
    }

    return (
        <div>
            <label htmlFor={name}>{label}</label>
            <input type={type} name={name} id={name} placeholder={placeholder} value={value} onChange={handleChange}/>
        </div>
    );
}