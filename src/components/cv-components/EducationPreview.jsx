export default function EducationPreview({school, degree, start, end}) {
    return (
        <div className="cv-section">
            <div className="info">
                <h4>{school}</h4>
                <p className="main-info">{degree}</p>
                <p className="secondary-info">{start.slice(0,4)} - {end.slice(0, 4)}</p>
            </div>
        </div>
    );
}