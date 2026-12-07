import PersonalInfoPreview from "./PersonalInfoPreview";
import EducationPreview from "./EducationPreview";
import ExperiencePreview from "./ExperiencePreview";
import "./Compiled.css";
export default function CompiledCv({cvData, setPage}) {
    console.log(cvData);
    return (
        <>
        <PersonalInfoPreview {...cvData} />
        {cvData.education.length > 0 && <h3 className="section-title">Formazione</h3>}
        {cvData.education.map(edu => <EducationPreview key = {`edu-${edu.id}`} {...edu} />)}
        {cvData.experience.length > 0 && <h3 className="section-title">Esperienza</h3>}
        {cvData.experience.map(exp => <ExperiencePreview key={`exp-${exp.id}`} {...exp} />)}
        <button className="back-button" onClick={() => setPage("compile")}>Torna alla compilazione</button>
        </>
    );
}