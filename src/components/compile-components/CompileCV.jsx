import PersonalInfo from "./PersonalInfo";
import Education from "./Education";
import Experience from "./Experience";
import "./SectionForm.css";
import { useState } from "react";
import {makeExperience, makeEducation, extractFormData} from "../../utility";

const cvData = {
    name: "",
    surname: "",
    email: "",
    phone: "",
    experience: [
        makeExperience()
    ],
    education: [
        makeEducation()
    ]
}




export default function CompileCV() {
    const [cv, setCV] = useState(cvData);
    console.log(cv);

    function handleSubmit(e) {
        e.preventDefault();
        const data = extractFormData(e.target);

        setCV({...cv, ...data});

    }

    function handleEducationSubmit(e) {
        e.preventDefault();
        const data = extractFormData(e.target);

        setCV(prevCv => ({
            ...prevCv,
            education: prevCv.education.map(edu => 
                String(edu.id) === data.id ? {...edu, ...data} : edu
            ),
        }));

    }

    function handleExperienceSubmit(e) {
        e.preventDefault();
        const data = extractFormData(e.target);

        setCV(prevCv => ({
            ...prevCv,
            experience: prevCv.experience.map(exp => 
                String(exp.id) === data.id ? {...exp, ...data} : exp
            ),
        }));
    }

    function handleAddExperience() {
        setCV(prevCv => ({
            ...prevCv,
            experience: [
                ...prevCv.experience,
                makeExperience()
            ]
        }));
    }

    function handleAddEducation() {

    }

    return (
        <>
        <PersonalInfo
            {...cv}
            onSubmit={handleSubmit}
        ></PersonalInfo>

        {cv.education.map(edu => {
            return (
                <Education
                    key={edu.id}
                    {...edu}
                    onSubmit={handleEducationSubmit}
                ></Education>
            )
        })}

        <button className="add-button">+ Aggiungi formazione</button>

        {cv.experience.map(exp => {
            return (
                <Experience
                    key={exp.id}
                    {...exp}
                    onSubmit={handleExperienceSubmit}
                ></Experience>
            )
        })}

        <button className="add-button" onClick={handleAddExperience}>+ Aggiungi esperienza</button>

        </>
    )
}