export default function FormHeader({formCount, title}) {
    return (
        <div className="section-heading">
            <span>{formCount < 10 ? "0" + formCount : formCount}</span>
            <h4>{title}</h4>
        </div>
    );
}