import PersonalInfo from "./PersonalInfo";
import Education from "./Education";
import Experience from "./Experience";
import "./SectionForm.css";
import Toastify from 'toastify-js'
import "toastify-js/src/toastify.css";
import { useState } from "react";
import {makeExperience, makeEducation, extractFormData} from "../../utility";

function showToast(e,text) {
    !e.nativeEvent?.detail?.saveAllEvent && Toastify({
        text,
        duration: 3000
    }).showToast();
}

export default function CompileCV({cv, setCV, setPage}) {
    
    console.log(cv);
    let formCount = 0;


    function handleSubmit(e) {
        e.preventDefault();
        const data = extractFormData(e.target);

        setCV({...cv, ...data});

        showToast(e,"Salvato con successo");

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

        showToast(e,"Salvato con successo");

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

        showToast(e,"Salvato con successo");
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
        setCV(prevCv => ({
            ...prevCv,
            education: [
                ...prevCv.education,
                makeEducation()
            ]
        }))
    }

    function handleDeletExperience(id) {
        setCV(prevCv => ({
            ...prevCv,
            experience: prevCv.experience.filter(exp => exp.id !== id),
        }));
    }

    function handleDeletEducation(id) {
        setCV(prevCv => ({
            ...prevCv,
            education: prevCv.education.filter(edu => edu.id !== id),
        }));
    }

    function createCV() {
        const forms = document.querySelectorAll("form");

         for (const form of forms) {
            if (!form.reportValidity()) {
                return;
            }
        }
        forms.forEach(form => form.dispatchEvent(new CustomEvent("submit", {
            bubbles: true,
            cancelable: true,
            detail: {
                saveAllEvent: true
            }
        })));
        setPage("preview");
    }

    return (
        <>
        <PersonalInfo
            formCount={++formCount}
            {...cv}
            onSubmit={handleSubmit}
        ></PersonalInfo>

        {cv.education.map(edu => {
            return (
                <Education
                    key={`edu-${edu.id}`}
                    formCount={++formCount}
                    {...edu}
                    onSubmit={handleEducationSubmit}
                    handleDelete={handleDeletEducation}
                ></Education>
            )
        })}

        <button className="add-button" onClick={handleAddEducation}>+ Aggiungi formazione</button>

        {cv.experience.map(exp => {
            return (
                <Experience
                    key={`exp-${exp.id}`}
                    formCount={++formCount}
                    {...exp}
                    onSubmit={handleExperienceSubmit}
                    handleDelete={handleDeletExperience}
                ></Experience>
            )
        })}

        <button className="add-button" onClick={handleAddExperience}>+ Aggiungi esperienza</button>

        <button className="save-all" onClick={createCV}>Crea CV</button>

        </>
    )
}