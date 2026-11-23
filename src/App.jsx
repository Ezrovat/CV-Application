import { useState } from 'react'

import cvLogo from './assets/cv-logo.svg'
import CompileCV from './components/compile-components/CompileCV.jsx'
import './App.css'


export default function App() {
  const [page, setPage] = useState({
    id: 1,
    title: "COMPILA",
    component: <CompileCV />
  })

  return (
    <>
      <div className="pagination">
        <span className="page-id">{page.id > 10 ? `${page.id}` : `0${page.id}`}</span> /
        <span className="page-title">{page.title}</span>
      </div>
      <main>
        <header>
          <img src={cvLogo} width="32px" height="32px" alt="cv-logo"></img>
          <div className="main-title">
            <h3>Il mio CV</h3>
            <p>Le tue esperienze, in ordine.</p>
          </div>
        </header>
        <CompileCV />
      </main>
    </>
  );
}

