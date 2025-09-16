import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <h2>Start saving for a better future for others</h2>
      <p>Download the Wings bank app on iOS or Android and open an account today.</p>
      <div className="store-buttons">
        <button>App Store</button>
        <button>Play Store</button>
      </div>

      <div className="footer-links">
        <div>
          <h4>Company</h4>
          <ul>
            <li>About</li>
            <li>Pricing</li>
            <li>Get card</li>
            <li>Benefits</li>
          </ul>
        </div>
        <div>
          <h4>Follow</h4>
          <ul>
            <li>Facebook</li>
            <li>Instagram</li>
            <li>LinkedIn</li>
            <li>Twitter</li>
          </ul>
        </div>
        <div>
          <h4>Help</h4>
          <ul>
            <li>Service</li>
            <li>Support</li>
            <li>Payment</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <h4>Support</h4>
          <ul>
            <li>Help & Support</li>
            <li>Education</li>
            <li>Hire an expert</li>
            <li>Talk to sales</li>
          </ul>
        </div>
      </div>

      <p className="copy">© 2024 Kahaf Design Agency</p>
    </footer>
  );
}

export default Footer;
