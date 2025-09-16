import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Wings</div>
      <ul className="nav-links">
        <li>Business</li>
        <li>Personal</li>
        <li>Features</li>
        <li>Testimonials</li>
      </ul>
      <div className="auth-buttons">
        <button className="login">Log in</button>
        <button className="signup">Sign up</button>
      </div>
    </nav>
  );
}

export default Navbar;
