import { useState, useEffect } from "react";
import { backendAPI } from "../libs/var";

export default function NewArmor() {
  const [fields, setFields] = useState({
    name: "",
    model: "",
    description: "",
    author: "",
    image: "",
    strength: "",
    speed: "",
    durability: "",
    firepower: "",
    technologyId: 0,
    movieId: 0,
    categoryId: 0,
  });

  // Creo uno useState per memorizzare le categorie recuperate dal backend
  const [categories, setCategories] = useState([]);
  // Creo uno useEffect per recuperare le categorie dal backend al caricamento del componente
  useEffect(() => {
    async function fetchCategories() {
      const response = await fetch(`${backendAPI}categories`);
      const data = await response.json();
      setCategories(data);
      setFields((actual) => ({ ...actual, categoryId: data[0].id }));
    }
    fetchCategories();
  }, []);

  // Creo uno useState per memorizzare le tecnologie recuperate dal backend
  const [technologies, setTechnologies] = useState([]);
  // Creo uno useEffect per recuperare le tecnologie dal backend al caricamento del componente
  useEffect(() => {
    async function fetchTechnologies() {
      const response = await fetch(`${backendAPI}technologies`);
      const data = await response.json();
      setTechnologies(data);
      setFields((actual) => ({ ...actual, technologyId: data[0].id }));
    }
    fetchTechnologies();
  }, []);

  // Creo uno useState per memorizzare i film recuperate dal backend
  const [movies, setMovies] = useState([]);
  // Creo uno useEffect per recuperare i film dal backend al caricamento del componente
  useEffect(() => {
    async function fetchMovies() {
      const response = await fetch(`${backendAPI}movies`);
      const data = await response.json();
      setMovies(data);
      setFields((actual) => ({ ...actual, movieId: data[0].id }));
    }
    fetchMovies();
  }, []);

  return (
    <section className="container">
      <h1>Inserisci una nuova armatura</h1>
      <form id="formCreateArmor">
        <div className="mt-3 row g-3">
          {/** name */}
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
            ></input>
          </div>

          {/** model */}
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
            ></input>
          </div>

          {/** description */}
          <div className="col-md-6">
            <label htmlFor="description" className="form-label">
              Descrizione
            </label>
            <textarea
              id="description"
              type="text-area"
              className="form-control"
              value={fields.description}
              onChange={(e) =>
                setFields((actual) => ({
                  ...actual,
                  description: e.target.value,
                }))
              }
            ></textarea>
          </div>

          {/** technology */}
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

          {/** movie */}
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

          {/** category */}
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

          {/** author */}
          <div className="col-md-6">
            <label htmlFor="author" className="form-label">
              Creatore
            </label>
            <input
              id="author"
              type="text"
              className="form-control"
              value={fields.author}
              onChange={(e) =>
                setFields((actual) => ({ ...actual, author: e.target.value }))
              }
            ></input>
          </div>

          {/** image */}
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
            ></input>
          </div>

          {/** strength */}
          <div className="col-md-6">
            <label htmlFor="strength" className="form-label">
              Forza
            </label>
            <input
              id="strength"
              type="text"
              className="form-control"
              value={fields.strength}
              onChange={(e) =>
                setFields((actual) => ({ ...actual, strength: e.target.value }))
              }
            ></input>
          </div>

          {/** speed */}
          <div className="col-md-6">
            <label htmlFor="speed" className="form-label">
              Velocità
            </label>
            <input
              id="speed"
              type="text"
              className="form-control"
              value={fields.speed}
              onChange={(e) =>
                setFields((actual) => ({ ...actual, speed: e.target.value }))
              }
            ></input>
          </div>

          {/** durability */}
          <div className="col-md-6">
            <label htmlFor="durability" className="form-label">
              Energia
            </label>
            <input
              id="durability"
              type="text"
              className="form-control"
              value={fields.durability}
              onChange={(e) =>
                setFields((actual) => ({
                  ...actual,
                  durability: e.target.value,
                }))
              }
            ></input>
          </div>

          {/** firepower */}
          <div className="col-md-6">
            <label htmlFor="firepower" className="form-label">
              Potenza di fuoco
            </label>
            <input
              id="firepower"
              type="text"
              className="form-control"
              value={fields.firepower}
              onChange={(e) =>
                setFields((actual) => ({
                  ...actual,
                  firepower: e.target.value,
                }))
              }
            ></input>
          </div>
        </div>
      </form>
    </section>
  );
}
