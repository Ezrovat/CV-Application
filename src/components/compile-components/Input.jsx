export default function Input({label, placeholder, type, name, initialValue}) {
    if (type === "hidden") {
        return <input type="hidden" name={name} defaultValue={initialValue ?? ""} />;
    }

    return (
        <div>
            <label>
                {label}
                {type !== "textarea" ?
                    <input type={type} name={name} placeholder={placeholder} defaultValue={initialValue ?? ""} required />
                : <textarea name={name} placeholder={placeholder} defaultValue={initialValue ?? ""} /> }
            </label>
        </div>
    );
}
