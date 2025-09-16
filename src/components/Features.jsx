import React from "react";
import "./Features.css";

function Features() {
  const features = [
    {
      title: "Fully regulated UK bank",
      desc: "Custom-tailored product suites streamline operations. Customers voted Wings the 2022 Best Business Banking Provider.",
      icon: "🏦"
    },
    {
      title: "You get best of Wings",
      desc: "Improve efficiency, free next-day transfers, and increase loyalty with secure team management.",
      icon: "✨"
    },
    {
      title: "Built for your business",
      desc: "We’re regulated by the same rules as the biggest banks. Open accounts straight from your phone.",
      icon: "📈"
    }
  ];

  return (
    <section className="features">
      <h2>Everything you should know about wings business bank</h2>
      <div className="features-grid">
        {features.map((f, i) => (
          <div className="feature-card" key={i}>
            <span className="feature-icon">{f.icon}</span>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
