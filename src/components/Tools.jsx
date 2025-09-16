import React from "react";
import "./Tools.css";
import tools from "../assets/tools.png";
function Tools() {
  return (
    <section className="tools">
      <div className="tools-left">
        <h2>Tools that you get paid, the easy way change the money</h2>
        <p>For round-the-clock support system and Instant Access</p>
        <ul>
          <li>Different types of savings, more coming soon.</li>
          <li>Access your savings instantly with no minimum deposit.</li>
          <li>Interest paid monthly, deposit up to £100,000.</li>
        </ul>
        <button className="btn-secondary">More customer service</button>
      </div>
      <div className="tools-right">
        <img src={tools} alt="Tools section" />
      </div>
    </section>
  );
}

export default Tools;
