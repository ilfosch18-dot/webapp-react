import { useState, useEffect } from "react";
import { backendAPI } from "../libs/var";
import "../styles/compare.css";

// Genera gli stessi punteggi utilizzati da Stats.jsx
function getStableScore(level, seed) {
  const ranges = {
    Low: [10, 33],
    Medium: [34, 70],
    High: [71, 100],
  };

  const range = ranges[level];

  if (!range) return 0;

  let hash = 0;

  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }

  return range[0] + (hash % (range[1] - range[0] + 1));
}

export default function ComparePage() {
  const [armors, setArmors] = useState([]);
  const [armorOneId, setArmorOneId] = useState("");
  const [armorTwoId, setArmorTwoId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchArmors() {
      try {
        const response = await fetch(`${backendAPI}armors`);

        if (!response.ok) {
          throw new Error("Impossibile recuperare le armature");
        }

        const data = await response.json();

        setArmors(data);

        if (data.length > 0) {
          setArmorOneId(String(data[0].id));

          if (data.length > 1) {
            setArmorTwoId(String(data[1].id));
          }
        }
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }

    fetchArmors();
  }, []);

  const armorOne = armors.find((armor) => String(armor.id) === armorOneId);

  const armorTwo = armors.find((armor) => String(armor.id) === armorTwoId);

  const characteristics = [
    { name: "STRENGTH", field: "strength" },
    { name: "SPEED", field: "speed" },
    { name: "DURABILITY", field: "durability" },
    { name: "FIREPOWER", field: "firepower" },
  ];

  if (loading) {
    return <section className="container">Loading Stark Database...</section>;
  }

  if (error) {
    return <section className="container">{error}</section>;
  }

  return (
    <section className="container compare-page">
      <div className="text-center mb-5">
        <span className="terminal-label">
          STARK INDUSTRIES // COMBAT ANALYSIS
        </span>

        <h1 className="hero-title mt-3">ARMOR COMPARISON</h1>

        <p className="compare-description">
          Seleziona due armature e confronta le loro prestazioni. Lascia che
          J.A.R.V.I.S. analizzi i dati.
        </p>
      </div>

      <div className="row g-4 mb-5">
        {/* ARMATURA 1 */}
        <div className="col-md-6">
          <div className="compare-panel">
            <label className="terminal-label mb-2">SELECT ARMOR // 01</label>

            <select
              className="form-select mb-4"
              value={armorOneId}
              onChange={(e) => setArmorOneId(e.target.value)}
            >
              {armors.map((armor) => (
                <option key={armor.id} value={armor.id}>
                  {armor.name}
                </option>
              ))}
            </select>

            {armorOne && (
              <>
                <h2 className="featured-title text-center">{armorOne.name}</h2>

                {armorOne.image && (
                  <img
                    className="compare-image"
                    src={backendAPI + armorOne.image}
                    alt={armorOne.name}
                  />
                )}
              </>
            )}
          </div>
        </div>

        {/* ARMATURA 2 */}
        <div className="col-md-6">
          <div className="compare-panel">
            <label className="terminal-label mb-2">SELECT ARMOR // 02</label>

            <select
              className="form-select mb-4"
              value={armorTwoId}
              onChange={(e) => setArmorTwoId(e.target.value)}
            >
              {armors.map((armor) => (
                <option key={armor.id} value={armor.id}>
                  {armor.name}
                </option>
              ))}
            </select>

            {armorTwo && (
              <>
                <h2 className="featured-title text-center">{armorTwo.name}</h2>

                {armorTwo.image && (
                  <img
                    className="compare-image"
                    src={backendAPI + armorTwo.image}
                    alt={armorTwo.name}
                  />
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* CONFRONTO STATISTICHE */}
      {armorOne && armorTwo && (
        <div className="compare-panel">
          <h2 className="hero-subtitle mb-5 text-center">
            PERFORMANCE ANALYSIS
          </h2>

          {characteristics.map((stat) => {
            const valueOne = getStableScore(
              armorOne[stat.field],
              `${armorOne.id}-${stat.name}`,
            );

            const valueTwo = getStableScore(
              armorTwo[stat.field],
              `${armorTwo.id}-${stat.name}`,
            );

            return (
              <div className="compare-stat mb-5" key={stat.field}>
                <h3 className="terminal-label text-center mb-3">{stat.name}</h3>

                <div className="row align-items-center g-3">
                  <div className="col-5 text-end">
                    <strong className="compare-numb">{valueOne}/100</strong>

                    <div className="progress mt-2">
                      <div
                        className="progress-bar bg-info"
                        style={{ width: `${valueOne}%` }}
                      />
                    </div>
                  </div>

                  <div className="col-2 text-center">
                    <span className="terminal-label">VS</span>
                  </div>

                  <div className="col-5">
                    <strong className="compare-numb">{valueTwo}/100</strong>

                    <div className="progress mt-2">
                      <div
                        className="progress-bar bg-danger"
                        style={{ width: `${valueTwo}%` }}
                      />
                    </div>
                  </div>
                </div>

                <p className="text-center mt-2 mb-0">
                  {valueOne > valueTwo
                    ? `${armorOne.name} WINS`
                    : valueTwo > valueOne
                      ? `${armorTwo.name} WINS`
                      : "DRAW"}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
