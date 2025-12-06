import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="Footer">
      <div className="footer-content">
        <div className="logo">
          <img src="https://via.placeholder.com/100x100?text=Logo" alt="Logo" />
        </div>
        <div className="social-icons">
          <a href="#facebook">
            <img
              src="https://via.placeholder.com/30x30?text=FB"
              alt="Facebook"
            />
          </a>
          <a href="instagram">
            <img
              src="https://via.placeholder.com/30x30?text=IG"
              alt="Instagram"
            />
          </a>
          <a href="twiter">
            <img
              src="https://via.placeholder.com/30x30?text=TW"
              alt="Twitter"
            />
          </a>
        </div>
        <p>Copyright @2024 All right reserved</p>
      </div>
    </footer>
  );
}
export default Footer;
