


export function makeExperience() {
    return {
        id: crypto.randomUUID(),
        company: "",
        position: "",
        start: "",
        end: "",
        description: ""
    }
}

export function makeEducation() {
    return {
        id: crypto.randomUUID(),
        school: "",
        degree: "",
        start: "",
        end: ""
    }
}

export function extractFormData(form) {
    const formData = new FormData(form);
    return Object.fromEntries(formData);
}

export function formatTextDate(date) {
    const dateObj = new Date(date);
    const formattedDate = dateObj.toLocaleDateString('it-IT', {
        month: 'long',
        year: 'numeric'
    });

    return formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);
}