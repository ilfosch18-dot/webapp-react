import { useParams } from "react-router";

export default function UpdateArmorPage() {
  const { id } = useParams();

  return (
    <div className="container">
      <h1>Aggiorna i dati dell'armatura ${id}</h1>
    </div>
  );
}
