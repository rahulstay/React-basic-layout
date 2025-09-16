import React from "react";
import "./Identity.css";

function Identity() {
  return (
    <section className="identity">
      <div className="identity-card">
        <h3>Your identity</h3>
        <p>Checking to make sure you and your ID match</p>
        <div className="identity-pricing">
          <p>$9.90 / mo</p>
          <span>For teams with advanced features</span>
        </div>
        <button className="btn-primary">Subscribe</button>
      </div>
    </section>
  );
}

export default Identity;
