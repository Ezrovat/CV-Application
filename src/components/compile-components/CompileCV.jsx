import PersonalInfo from "./PersonalInfo";
import Education from "./Education";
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

export default function CompileCV() {
    const [cv, setCV] = useState(cvData);
    console.log(cv);

    function handleSubmit(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        if(form.getAttribute("id") === "education") {
            setCV(prevCv => ({
                ...prevCv,
                education: prevCv.education.map(edu => 
                    String(edu.id) === data.id ? {...edu, ...data} : edu
                ),
            }));
        }

        if(form.getAttribute("id") === "personal-info") {
            setCV({...cv, ...data});
        }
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
                    onSubmit={handleSubmit}
                ></Education>
            )
        })}

        </>
    )
}