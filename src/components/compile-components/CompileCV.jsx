import PersonalInfo from "./PersonalInfo";
import Education from "./Education";
import Experience from "./Experience";
import "./SectionForm.css";
import { useState } from "react";

const cvData = {
    name: "",
    surname: "",
    email: "",
    phone: "",
    experience: [
        {
            id: 1,
            company: "",
            position: "",
            start: "",
            end: "",
            description: ""
        }
    ],
    education: [
        {
            id: 1,
            school: "",
            degree: "",
            start: "",
            end: ""
        }
    ]
}

function extractFormData(form) {
    const formData = new FormData(form);
    return Object.fromEntries(formData);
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

        {cv.experience.map(exp => {
            return (
                <Experience
                    key={exp.id}
                    {...exp}
                    onSubmit={handleExperienceSubmit}
                ></Experience>
            )
        })}

        </>
    )
}