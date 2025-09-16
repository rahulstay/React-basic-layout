import React from "react";
import "./Impact.css";

function Impact() {
  const stats = [
    { number: "97,000", label: "Customer making greener choices" },
    { number: "£288M+", label: "Green home improvement lending" },
    { number: "49,000T", label: "CO2 removed throughout 2022" }
  ];

  return (
    <section className="impact">
      <h2>
        We can help you enjoy life today, dream big for the future, protect the world we all share
      </h2>
      <div className="impact-grid">
        {stats.map((s, i) => (
          <div className="impact-card" key={i}>
            <h3>{s.number}</h3>
            <p>{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Impact;
