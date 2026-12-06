import {formatTextDate} from '../../utility.js';
export default function ExperiencePreview({company, position, start, end, description}) {
    return (
        <div className="cv-section">
            <div className="info">
                <h4>{position}</h4>
                <p className="main-info">{company}</p>
                <p className="secondary-info">{formatTextDate(start)} - {formatTextDate(end)}</p>
                <ul>
                    <li className="main-info">{description}</li>
                </ul>
            </div>
        </div>
    );
}