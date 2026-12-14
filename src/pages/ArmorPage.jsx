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
      <div className="row row-cols-2 g-4 mb-5">
        {armor.map((armor) => (
          <div className="col" key={armor.id}>
            <div className="card h-100">
              <img
                className="img-fluid armor-image"
                src={armor.image ? backendAPI + armor.image : placeholder}
                alt={armor.name}
              ></img>
              <div className="card-body">
                <h3 className="h5 hero-description-hall-armor">{armor.name}</h3>
              </div>
              <div className="text-center card-footer">
                <Link
                  className="hero-subtitle-hall-armor"
                  to={`/armor/${armor.id}`}
                >
                  Dettaglio
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
