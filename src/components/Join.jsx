import React from "react";
import "./Join.css";
import jwing from "../assets/jwing.png"

function Join() {
  return (
    <section className="join">
      <div className="join-left">
        <img src={jwing} alt="Join Wings" />
      </div>
      <div className="join-right">
        <h2>Join the 15+ million using Wings to connect owners</h2>
        <p>Target Tuition use a Wings Business bank account</p>
        <ul>
          <li>Save without paying tax on earned interest.</li>
          <li>Instant access savings, paid monthly.</li>
          <li>Deposit up to £20,000 with no minimum deposit.</li>
        </ul>
        <button className="btn-secondary">Connect the business</button>
      </div>
    </section>
  );
}

export default Join;
