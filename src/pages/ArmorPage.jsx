import { useState, useEffect } from "react";
import { Link } from "react-router";
import { backendAPI } from "../libs/var";
import Loader from "../components/ui/Loader";
import "../styles/armor.css";

import placeholder from "../assets/ironmanmask.png";
import { useAuth0 } from "@auth0/auth0-react";

export default function ArmorPage() {
  const [armor, setArmor] = useState([]);
  const [loading, setloading] = useState(false);
  const { isAuthenticated, getAccessTokenSilently } = useAuth0();

  // fetch armor
  useEffect(() => {
    async function fetchArmor() {
      setloading(true);
      // Creo una simulazione di ritardo
      await new Promise((res) => setTimeout(res, 2000));
      const response = await fetch(`${backendAPI}armors`, {
        headers: isAuthenticated
          ? {
              Authorization: `Bearer ${await getAccessTokenSilently()}`,
            }
          : {},
      });
      const data = await response.json();
      console.log(data);
      setArmor(data);
      setloading(false);
    }

    fetchArmor();
  }, [isAuthenticated, getAccessTokenSilently]);

  return (
    <section className="container text-white">
      <h1 className="text-center mt-3 hero-title">HALL OF ARMOR</h1>
      <p className="text-center pb-5 hero-description-hall-armor">
        Benvenuto nell'archivio ufficiale delle Stark Industries. Qui sono
        raccolte tutte le armature progettate e sviluppate da Tony Stark, dalla
        Mark I fino alle più avanzate evoluzioni della nanotecnologia. Esplora
        ogni modello, scopri le sue caratteristiche e consulta le schede
        tecniche di ogni singola armatura.
      </p>
      {loading && <Loader />}
      <div className="row row-cols-1 row-cols-md-3 g-4 mb-5">
        {" "}
        {armor.map((armor) => (
          <div className="col" key={armor.id}>
            <div className="armor-display h-100">
              {/* HEADER */}
              <div className="d-flex justify-content-between">
                <p className="terminal-label mb-3">{armor.category.name}</p>
                <span className="bit-label">16-BIT</span>
              </div>

              {/* IMMAGINE ARMATURA */}
              <div className="armor-image-home">
                <img
                  src={armor.image ? backendAPI + armor.image : placeholder}
                  alt={armor.name}
                />
              </div>

              {/* NOME ARMATURA */}
              <h3 className="hero-description-hall-armor text-center mt-3">
                {armor.name}
              </h3>

              {/* FOOTER */}

              <div className="text-center">
                <Link
                  className="hero-subtitle-hall-armor"
                  to={`/armor/${armor.id}`}
                >
                  DETTAGLIO ARMATURA
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
