import ArmorForm from "../components/features/ArmorForm";

export default function NewArmor() {
  return (
    <section className="container text-white">
      <h1 className="hero-title text-center mt-3 pb-5">
        Inserisci una nuova armatura
      </h1>
      <ArmorForm />
    </section>
  );
}
