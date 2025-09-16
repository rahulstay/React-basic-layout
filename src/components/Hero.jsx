import React from "react";
import "./Hero.css";
import ccard from "../assets/ccard.png";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Ai backed finance solution</h1>
        <p>
          Wing makes complex financial work effortless. Our customizable platform
          outlasts any single AI model, adapting to firm-specific use cases and
          automating workflows from day one.
        </p>
        <button className="btn-primary">Get started</button>
      </div>
      <div className="hero-img">
        <img id="imgc" src={ccard} alt="Credit cards" />
      </div>
    </section>
  );
}

export default Hero;

