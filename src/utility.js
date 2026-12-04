let experienceId = 1;
let educationId = 1;

export function makeExperience() {
    return {
        id: experienceId++,
        company: "",
        position: "",
        start: "",
        end: "",
        description: ""
    }
}

export function makeEducation() {
    return {
        id: educationId++,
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