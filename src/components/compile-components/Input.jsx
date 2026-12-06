import { useState } from "react";
export default function Input({label, placeholder, type, name, initialValue}) {
    

    return (
        <div>
            <label htmlFor={name}>{label}</label>
            {type !== "textarea" ?
                <input type={type} name={name} id={name} placeholder={placeholder} defaultValue={initialValue ?? ""} />
            : <textarea type={type} name={name} id={name} placeholder={placeholder} defaultValue={initialValue ?? ""} /> }
        </div>
    );
}