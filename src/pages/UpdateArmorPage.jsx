import { useParams } from "react-router";
import ArmorForm from "../components/features/ArmorForm";

export default function UpdateArmorPage() {
  const { id } = useParams();

  return (
    <section className="container">
      <h1>{`Aggiorna i dati dell'armatura ${id}`}</h1>
      <ArmorForm updateId={id} />
    </section>
  );
}
