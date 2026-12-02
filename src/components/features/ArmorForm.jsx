import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { backendAPI } from "../../libs/var";
import StarRating from "../ui/StarRating";

export default function ArmorForm({ updateId }) {
  const navigate = useNavigate();

  const [fields, setFields] = useState({
    name: "",
    model: "",
    description: "",
    image: "",
    strength: "",
    speed: "",
    durability: "",
    firepower: "",
    technologyId: 0,
    movieId: 0,
    categoryId: 0,
  });

  const [categories, setCategories] = useState([]);
  const [technologies, setTechnologies] = useState([]);
  const [movies, setMovies] = useState([]);

  // Recupero categorie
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

  // Recupero tecnologie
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

  // Recupero film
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
    if (!updateId) return;

    async function fetchArmor() {
      const response = await fetch(`${backendAPI}armors/${updateId}`);
      const data = await response.json();
      console.log(data);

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

  // Invio del form
  async function handlerSubmit(e) {
    e.preventDefault();

    const response = await fetch(
      updateId ? `${backendAPI}armors/${updateId}` : `${backendAPI}armors`,
      {
        method: updateId ? "PATCH" : "POST",
        body: JSON.stringify(fields),
        headers: {
          "Content-Type": "application/json",
        },
      },
    );

    const data = await response.json();

    navigate(`/armor/${updateId || data.id}`);
  }

  return (
    <form id="formCreateArmor" onSubmit={handlerSubmit}>
      <div className="mt-3 row g-3">
        <div className="col-md-6">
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

        <div className="col-md-6">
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

        <div className="col-md-6">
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

        <div className="col-md-6">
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

        <div className="col-md-6">
          <label htmlFor="image" className="form-label">
            Immagine
          </label>
          <input
            id="image"
            type="text"
            className="form-control"
            value={fields.image}
            onChange={(e) =>
              setFields((actual) => ({ ...actual, image: e.target.value }))
            }
          />
        </div>

        <div className="col-md-6">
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

        <div className="col-md-12">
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
          <label className="form-label">Forza</label>
          <StarRating
            value={fields.strength}
            onChange={(value) =>
              setFields((actual) => ({ ...actual, strength: value }))
            }
          />
        </div>

        <div className="col-md-3">
          <label className="form-label">Velocità</label>
          <StarRating
            value={fields.speed}
            onChange={(value) =>
              setFields((actual) => ({ ...actual, speed: value }))
            }
          />
        </div>

        <div className="col-md-3">
          <label className="form-label">Energia</label>
          <StarRating
            value={fields.durability}
            onChange={(value) =>
              setFields((actual) => ({ ...actual, durability: value }))
            }
          />
        </div>

        <div className="col-md-3">
          <label className="form-label">Potenza di fuoco</label>
          <StarRating
            value={fields.firepower}
            onChange={(value) =>
              setFields((actual) => ({ ...actual, firepower: value }))
            }
          />
        </div>
      </div>

      <button type="submit" className="mt-3 btn btn-danger">
        {updateId ? "Aggiorna armatura" : "Crea armatura"}
      </button>
    </form>
  );
}
