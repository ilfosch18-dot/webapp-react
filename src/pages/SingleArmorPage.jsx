import { useNavigate, useParams } from "react-router";
import { useState, useEffect } from "react";
import { backendAPI } from "../libs/var";
import Alert from "../components/ui/Alert";
import DeleteArmor from "../components/features/DeleteArmor";
import { Link } from "react-router";
import { useAuth0 } from "@auth0/auth0-react";
import Stats from "../components/ui/stats";

export default function SingleArmorPage() {
  const { isAuthenticated, getAccessTokenSilently } = useAuth0();
  const { id } = useParams();
  const [armor, setArmor] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchArmor() {
      try {
        const response = await fetch(`${backendAPI}armors/${id}`);
        if (!response.ok) {
          if (response.status === 404 || response.status === 400) {
            navigate("/notfound");
            return;
          } else {
            throw new Error("Errore nel fetching dei dati, riprova più tardi");
          }
        }
        const data = await response.json();
        console.log(data);
        setArmor(data);
      } catch (e) {
        console.log(e.message);
        setError(e.message);
      }
    }
    fetchArmor();
  }, [id, navigate]);

  return (
    <section className="container">
      {error !== "" && <Alert type="danger">{error}</Alert>}
      {armor !== null && (
        <div className="row g-4">
          {/* Prima colonna */}
          <div className="col-md-6">
            <h1 className="hero-title">{armor.name}</h1>
            <div className="d-flex align-items-center gap-2 mb-3">
              <div className="badge text-bg-warning">{armor.category.name}</div>
              {isAuthenticated && (
                <form
                  onSubmit={(e) =>
                    DeleteArmor(e, armor.id, navigate, getAccessTokenSilently)
                  }
                >
                  <button type="submit" className="btn btn-danger btn-sm">
                    JARVIS, Protocollo Tabula Rasa
                  </button>
                  <Link
                    to={`/updatearmor/${armor.id}`}
                    className="m-3 btn btn-warning btn-sm"
                  >
                    JARVIS, prepara gli attrezzi
                  </Link>
                </form>
              )}
            </div>

            <p className="hero-description-single-armor ">
              {armor.description}
            </p>

            <Stats armor={armor} />
          </div>

          {/* Seconda colonna */}
          <div className="col-md-6">
            {/* qui inserirò l'immagine dell'armatura */}
            {/** se ho un immage inseriscila altrimenti lascia in bianco */}
            {armor.image && (
              <img
                className="img-fluid"
                src={backendAPI + armor.image}
                alt="armor.name"
              ></img>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
