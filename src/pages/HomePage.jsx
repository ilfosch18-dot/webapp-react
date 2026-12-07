import { Link } from "react-router";
import "../styles/homepage.css";
import { useAuth0 } from "@auth0/auth0-react";
import Alert from "../components/ui/Alert";

export default function HomePage() {
  const { isAuthenticated } = useAuth0;

  return (
    <main className="container-fluid px-4 homepage">
      {isAuthenticated && <Alert>Al momento sei loggato correttamente</Alert>}

      <div className="row g-4">
        {/* PANNELLO SINISTRO */}
        <section className="col-lg-7">
          <div className="hero-panel h-100 d-flex flex-column">
            <div>
              <span className="terminal-label">
                STARK INDUSTRIES // HALL OF ARMOR
              </span>

              <h1 className="hero-title mt-4">STARK ARMORY</h1>

              <h2 className="hero-subtitle">IRON MAN ARMOR DATABASE</h2>

              <p className="hero-description mt-4">
                Archivio tecnico riservato che raccoglie tutti gli esoscheletri
                potenziati, dal Mark I al Mark LXXXV. Esplora gli schemi in
                pixel art, consulta i dati telemetrici di combattimento,
                confronta gli equipaggiamenti tattici e registra nuovi
                prototipi.
              </p>
            </div>

            {/* PULSANTI */}
            <div className="hero-actions d-flex flex-wrap gap-3 mt-auto pt-5">
              <Link to="/armor" className="btn btn-cyan">
                BROWSE ARCHIVE
              </Link>

              <Link to="/compare" className="btn btn-outline-cyan">
                COMPARE SUITS
              </Link>

              <Link to="/newarmor" className="btn btn-red">
                + REGISTER MARK
              </Link>
            </div>
          </div>
        </section>

        {/* PANNELLO DESTRO */}
        <section className="col-lg-5">
          <div className="featured-panel h-100">
            {/* HEADER ARMATURA */}
            <div className="featured-header d-flex justify-content-between align-items-center">
              <div>
                <span className="terminal-label">FEATURED BAY // 085</span>

                <h2 className="featured-title mb-0">MARK LXXXV</h2>
              </div>

              <span className="technology-label">NANOTECH</span>
            </div>

            {/* IMMAGINE ARMATURA */}
            <div className="armor-display">
              <div className="d-flex justify-content-between">
                <span className="terminal-label">BAY_85</span>
                <span className="bit-label">16-BIT</span>
              </div>

              <div className="armor-image">
                <img src="/src/assets/mark85.png" alt="Iron Man Mark LXXXV" />
              </div>

              <p className="terminal-label text-center mb-0">
                CUSTOM PIXEL ART BAY // 256X256
              </p>
            </div>

            {/* STATISTICHE */}
            <div className="row g-3 featured-stats">
              <div className="col-6">
                <div className="stat-box">
                  <span>FIREPOWER</span>
                  <h3>99 / 100</h3>
                </div>
              </div>

              <div className="col-6">
                <div className="stat-box">
                  <span>APPEARANCE</span>
                  <p>ENDGAME (2019)</p>
                </div>
              </div>
            </div>

            {/* FOOTER ARMATURA */}
            <div className="featured-footer d-flex justify-content-between align-items-center">
              <span className="rating">
                ★★★★★ <small>5.0</small>
              </span>

              <Link to="/armor/85" className="open-dossier">
                OPEN DOSSIER &gt;
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
