import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { backendAPI } from "../../libs/var";
import StarRating from "../ui/StarRating";
import { useAuth0 } from "@auth0/auth0-react";

export default function ArmorForm({ updateId }) {
  // useNavigate è un HOOK per navigare verso un'altra pagina dopo il salvataggio
  const navigate = useNavigate();

  // useAuth0 è un hook che permette la gestione relativa alla sicurezza
  const { isLoading, isAuthenticated, getAccessTokenSilently } = useAuth0();

  // Stato principale del form: contiene tutti i dati dell'armatura
  const [fields, setFields] = useState({
    name: "",
    model: "",
    description: "",
    image: null,
    strength: "",
    speed: "",
    durability: "",
    firepower: "",
    technologyId: 0,
    movieId: 0,
    categoryId: 0,
  });

  // Stati che contengono le opzioni da mostrare nelle select del form
  const [categories, setCategories] = useState([]);
  const [technologies, setTechnologies] = useState([]);
  const [movies, setMovies] = useState([]);

  // Recupero categorie dal backend tramite fetch
  useEffect(() => {
    async function fetchCategories() {
      const response = await fetch(`${backendAPI}categories`);
      const data = await response.json();

      setCategories(data);

      if (!updateId && data.length > 0) {
        setFields((actual) => ({
          ...actual,
          categoryId: data[0].id,
        }));
      }
    }

    fetchCategories();
  }, [updateId]);

  // Recupero tecnologie dal backend tramite fetch
  useEffect(() => {
    async function fetchTechnologies() {
      const response = await fetch(`${backendAPI}technologies`);
      const data = await response.json();

      setTechnologies(data);

      if (!updateId && data.length > 0) {
        setFields((actual) => ({
          ...actual,
          technologyId: data[0].id,
        }));
      }
    }

    fetchTechnologies();
  }, [updateId]);

  // Recupero film dal backend tramite fetch
  useEffect(() => {
    async function fetchMovies() {
      const response = await fetch(`${backendAPI}movies`);
      const data = await response.json();

      setMovies(data);

      if (!updateId && data.length > 0) {
        setFields((actual) => ({
          ...actual,
          movieId: data[0].id,
        }));
      }
    }

    fetchMovies();
  }, [updateId]);

  // Recupero armatura da modificare
  useEffect(() => {
    // Se è presente updateId, recupera dal backend i dati dell'armatura da modificare
    if (!updateId) return;

    async function fetchArmor() {
      const response = await fetch(`${backendAPI}armors/${updateId}`);
      const data = await response.json();
      console.log(data);

      // Popola il form con i dati dell'armatura recuperata
      setFields({
        name: data.name,
        model: data.model,
        description: data.description,
        image: data.image,
        strength: data.strength,
        speed: data.speed,
        durability: data.durability,
        firepower: data.firepower,
        technologyId: data.technologyId,
        movieId: data.movieId,
        categoryId: data.categoryId,
      });
    }

    fetchArmor();
  }, [updateId]);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate("/not-found");
    }
  }, [isAuthenticated, isLoading, navigate]);

  // Gestione dell'invio del form: POST per creare una nuova armatura, PATCH per modificarne una esistente
  async function handlerSubmit(e) {
    e.preventDefault();

    try {
      const formData = new FormData();

      for (const key in fields) {
        if (key !== "image" && fields[key] !== null) {
          formData.append(key, fields[key]);
        }
      }

      if (fields.image instanceof File) {
        formData.append("image", fields.image);
      }

      const token = await getAccessTokenSilently();

      const response = await fetch(
        updateId ? `${backendAPI}armors/${updateId}` : `${backendAPI}armors`,
        {
          method: updateId ? "PATCH" : "POST",
          body: formData,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!response.ok) {
        throw new Error("Errore durante il salvataggio dell'armatura");
      }

      const data = await response.json();

      navigate(`/armor/${updateId || data.id}`);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    // Rendering del form, i campi sono gestiti tramite lo stato fields
    <form id="formCreateArmor" onSubmit={handlerSubmit}>
      <div className="mt-3 row g-3">
        <div className="col-md-6 hero-subtitle">
          <label htmlFor="name" className="form-label">
            Nome armatura
          </label>
          <input
            id="name"
            type="text"
            className="form-control"
            value={fields.name}
            onChange={(e) =>
              setFields((actual) => ({ ...actual, name: e.target.value }))
            }
          />
        </div>

        <div className="col-md-6 hero-subtitle">
          <label htmlFor="movie" className="form-label">
            In quale film è apparso?
          </label>
          <select
            id="movie"
            className="form-select"
            value={fields.movieId}
            onChange={(e) =>
              setFields((actual) => ({
                ...actual,
                movieId: Number(e.target.value),
              }))
            }
          >
            {movies.map((mov) => (
              <option key={mov.id} value={mov.id}>
                {mov.title}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-6 hero-subtitle">
          <label htmlFor="model" className="form-label">
            Modello
          </label>
          <input
            id="model"
            type="text"
            className="form-control"
            value={fields.model}
            onChange={(e) =>
              setFields((actual) => ({ ...actual, model: e.target.value }))
            }
          />
        </div>

        <div className="col-md-6 hero-subtitle">
          <label htmlFor="technology" className="form-label">
            Tecnologia
          </label>
          <select
            id="technology"
            className="form-select"
            value={fields.technologyId}
            onChange={(e) =>
              setFields((actual) => ({
                ...actual,
                technologyId: Number(e.target.value),
              }))
            }
          >
            {technologies.map((tech) => (
              <option key={tech.id} value={tech.id}>
                {tech.name}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-6 hero-subtitle">
          <label htmlFor="image" className="form-label">
            Carica un immagine
          </label>
          <input
            id="image"
            accept="image/*"
            type="file"
            className="form-control"
            // questo si chiama semi controlled component perchè non c'è value
            onChange={(e) =>
              // faccio .files[0] per bloccare l'invio ad un solo file per volta
              setFields((actual) => ({ ...actual, image: e.target.files[0] }))
            }
          />
        </div>

        <div className="col-md-6 hero-subtitle">
          <label htmlFor="category" className="form-label">
            Categoria
          </label>
          <select
            id="category"
            className="form-select"
            value={fields.categoryId}
            onChange={(e) =>
              setFields((actual) => ({
                ...actual,
                categoryId: Number(e.target.value),
              }))
            }
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-12 hero-subtitle">
          <label htmlFor="description" className="form-label">
            Descrizione
          </label>
          <textarea
            id="description"
            className="form-control"
            value={fields.description}
            onChange={(e) =>
              setFields((actual) => ({
                ...actual,
                description: e.target.value,
              }))
            }
          />
        </div>

        <div className="col-md-3">
          <label className="form-label hero-description">Forza</label>
          <StarRating
            value={fields.strength}
            onChange={(value) =>
              setFields((actual) => ({ ...actual, strength: value }))
            }
          />
        </div>

        <div className="col-md-3">
          <label className="form-label hero-description">Velocità</label>
          <StarRating
            value={fields.speed}
            onChange={(value) =>
              setFields((actual) => ({ ...actual, speed: value }))
            }
          />
        </div>

        <div className="col-md-3">
          <label className="form-label hero-description">Energia</label>
          <StarRating
            value={fields.durability}
            onChange={(value) =>
              setFields((actual) => ({ ...actual, durability: value }))
            }
          />
        </div>

        <div className="col-md-3">
          <label className="form-label hero-description">
            Potenza di fuoco
          </label>
          <StarRating
            value={fields.firepower}
            onChange={(value) =>
              setFields((actual) => ({ ...actual, firepower: value }))
            }
          />
        </div>
      </div>

      {/* Pulsante di invio: il testo cambia in base alla modalità creazione o modifica */}
      <button type="submit" className="mt-3 btn btn-danger">
        {updateId ? "Aggiorna armatura" : "Crea armatura"}
      </button>
    </form>
  );
}
