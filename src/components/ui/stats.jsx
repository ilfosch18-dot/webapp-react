function getStableScore(level, seed) {
  const ranges = {
    Low: [10, 33],
    Medium: [34, 70],
    High: [71, 100],
  };

  const range = ranges[level];

  if (!range) return 0;

  // Genera un hash stabile partendo dall'ID e dalla statistica
  let hash = 0;

  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }

  // Converte il risultato nel range corrispondente
  return range[0] + (hash % (range[1] - range[0] + 1));
}

export default function Stats({ armor }) {
  const stats = [
    {
      name: "STRENGTH",
      level: armor.strength,
    },
    {
      name: "SPEED",
      level: armor.speed,
    },
    {
      name: "DURABILITY",
      level: armor.durability,
    },
    {
      name: "FIREPOWER",
      level: armor.firepower,
    },
  ];

  return (
    <div className="armor-stats mt-4">
      <h2 className="hero-subtitle mb-4">ARMOR SPECIFICATIONS</h2>

      {stats.map((stat) => {
        const value = getStableScore(stat.level, `${armor.id}-${stat.name}`);

        return (
          <div className="mb-4" key={stat.name}>
            <div className="d-flex justify-content-between mb-2">
              <span className="terminal-label">{stat.name}</span>

              <span className="stat-value hero-subtitle">{value}/100</span>
            </div>

            <div className="progress">
              <div
                className="progress-bar bg-info"
                style={{ width: `${value}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
