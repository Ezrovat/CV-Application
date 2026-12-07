export default function FormHeader({formCount, title, showDel=true, onDelete, id}) {
    return (
        <div className="section-heading">
            <span>{formCount < 10 ? "0" + formCount : formCount}</span>
            <h4>{title}</h4>
            {showDel && <button className="del-button" onClick={() => onDelete(id)}>X</button>}
        </div>
    );
}