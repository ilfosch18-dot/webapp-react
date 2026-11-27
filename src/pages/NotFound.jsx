import { Link } from "react-router";

export default function NotFound() {
  return (
      <section className="mt-5 container d-flex flex-column justify-content-center align-items-center text-center">
          <div><img src="./src/assets/doom.gif" alt="Doom"/></div>
          <h1 className="display-1"><strong>Errore 404</strong> - Pagina non trovata</h1>
          <p className="fs-5">La pagina che stai cercando non esiste o è stata spostata.</p>
          <Link to={'/'} className="bg-danger rounded-2 p-2 nav-link text-white fw-bold">Ritorna alla Home</Link>
      </section>
  )
}