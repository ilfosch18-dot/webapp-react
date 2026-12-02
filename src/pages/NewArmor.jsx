import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { backendAPI } from "../libs/var";
import StarRating from "../components/ui/StarRating";

export default function NewArmor() {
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

  async function handlerSubmit(e) {
    e.preventDefault();
    //console.log(fields);

    const response = await fetch(`${backendAPI}armors`, {
      method: "POST",
      body: JSON.stringify(fields),
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();
    navigate(`/armor/${data.id}`);
  }

  return (
    <section className="container">
      <h1>Inserisci una nuova armatura</h1>
      <form id="formCreateArmor" onSubmit={handlerSubmit}>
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

          {/** description */}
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
            ></textarea>
          </div>

          {/** strength */}
          <div className="col-md-3">
            <label className="form-label">Forza</label>
            <StarRating
              value={fields.strength}
              onChange={(value) =>
                setFields((actual) => ({
                  ...actual,
                  strength: value,
                }))
              }
            />
          </div>

          {/** speed */}
          <div className="col-md-3">
            <label className="form-label">Velocità</label>
            <StarRating
              value={fields.speed}
              onChange={(value) =>
                setFields((actual) => ({
                  ...actual,
                  speed: value,
                }))
              }
            />
          </div>

          {/** durability */}
          <div className="col-md-3">
            <label className="form-label">Energia</label>
            <StarRating
              value={fields.durability}
              onChange={(value) =>
                setFields((actual) => ({
                  ...actual,
                  durability: value,
                }))
              }
            />
          </div>

          {/** firepower */}
          <div className="col-md-3">
            <label className="form-label">Potenza di fuoco</label>
            <StarRating
              value={fields.firepower}
              onChange={(value) =>
                setFields((actual) => ({
                  ...actual,
                  firepower: value,
                }))
              }
            />
          </div>
        </div>

        {/** submit */}
        <button type="submit" className="mt-3 btn btn-danger">
          Crea armatura
        </button>
      </form>
    </section>
  );
}
