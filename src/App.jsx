import { useState } from 'react'

import cvLogo from './assets/cv-logo.svg'
import CompileCV from './components/compile-components/CompileCV.jsx'
import CompiledCv from './components/cv-components/CompiledCv.jsx'
import './App.css'

const cvData = {
    name: "Giulia",
    surname: "Rossi",
    email: "giulia.rossi@example.com",
    phone: "+39 333 123 4567",
    experience: [
        {
            id: crypto.randomUUID(),
            company: "Studio Forma",
            position: "Assistente marketing",
            start: "2023-09-01",
            end: "2025-06-30",
            description:
                "Gestione dei contenuti social, supporto alle campagne " +
                "pubblicitarie e analisi dei risultati. Collaborazione " +
                "con il team creativo per la realizzazione di materiali promozionali."
        },
        {
            id: crypto.randomUUID(),
            company: "Studio Forma",
            position: "Social media intern",
            start: "2022-09-01",
            end: "2023-08-31",
            description:
                "Supporto alla creazione di contenuti social e alla gestione " +
                "del calendario editoriale."
        }
    ],
    education: [
        {
            id: crypto.randomUUID(),
            school: "Università di Bologna",
            degree: "Laurea in Scienze della Comunicazione",
            start: "2020-09-01",
            end: "2023-07-20"
        },
        {
            id: crypto.randomUUID(),
            school: "Liceo scientifico Fermi",
            degree: "Diploma scientifico",
            start: "2015-09-01",
            end: "2020-07-15"
        }
    ]
};



export default function App() {
  const [page, setPage] = useState("compile");
  const [cv, setCV] = useState(cvData);

  const pages = {
      compile: {
          id: 1,
          title: "COMPILA",
          component: <CompileCV 
              cv={cv}
              setCV={setCV}
              setPage={setPage}/>
      },
      preview: {
          id: 2,
          title: "VISUALIZZA",
          component: <CompiledCv 
              cvData={cv}
              setPage={setPage}/>
      }
  };

  return (
    <>
      <div className="pagination">
        <span className="page-id">{pages[page].id > 10 ? `${pages[page].id}` : `0${pages[page].id}`}</span> /
        <span className="page-title">{pages[page].title}</span>
      </div>
      <main>
        <header>
          <img src={cvLogo} width="32px" height="32px" alt="cv-logo"></img>
          <div className="main-title">
            <h3>Il mio CV</h3>
            <p>Le tue esperienze, in ordine.</p>
          </div>
        </header>
        {pages[page].component}
      </main>
    </>
  );
}

