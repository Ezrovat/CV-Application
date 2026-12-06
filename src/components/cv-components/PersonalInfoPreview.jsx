export default function PersonalInfoPreview({name, surname, email, phone}) {
    return (
        <div className="cv-section">
            <div className="info">
                <h1>{name} {surname}</h1>
                <p className="main-info">{email}</p>
                <p className="main-info">{phone}</p>
            </div>
        </div>
    );
}