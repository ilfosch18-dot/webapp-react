export default function StarRating({ value, onChange }) {
  // Creo un array contenente i tre livelli disponibili
  const levels = ["Low", "Medium", "High"];

  return (
    <div>
      {/** Uso map per scorrere l'array levels e gli do 2 parametri */}
      {levels.map((level, index) => (
        <span
          key={level}
          // al click il parametro level comunica il suo valore
          onClick={() => onChange(level)}
          style={{
            cursor: "pointer",
            // restituisco la posizione del valore attualmente selezionato nell'array.
            color: index <= levels.indexOf(value) ? "gold" : "gray",
            fontSize: "25px",
            marginRight: "5px",
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}
