import React from "react";
import "./FeaturedWorks.css";

function FeaturedWorks() {
  return (
    <section className="FeaturedWorks">
      <h2 className="section-title">Featured Works</h2>
      <div className="featured-cont">
        <div className="work-item">
          <img
            src="/Image/Hotwheel.png"
            alt="HOT WHEELS E-COMMERCE"
            className="work-image"
          />
          <div className="work-content">
            <h3>Hot Wheels toy car E-Commerce Website</h3>
            <div className="year-type">
              <span className="year-badge">2025</span>{" "}
              React.js,CSS,Routing,javascript
            </div>
            <p className="work-description">
              A fully responsive e-commerce website built using React. It
              includes product listings, product details pages, filters, and a
              cart page. This project helped me understand component-based UI
              development and how routing works in real applications.
            </p>
          </div>
        </div>
        <div className="work-item">
          <img
            src="/Image/Portfolio.png"
            alt="Personal Portfolio Website"
            className="work-image"
          />
          <div className="work-content">
            <h3>Personal Portfolio Website (This website) </h3>
            <div className="year-type">
              <span className="year-badge">2024</span>{" "}
              Ract.js,CSS,Components,Figma
            </div>
            <p className="work-description">
              A modern portfolio website designed in Figma and developed using
              React. It focuses on clean typography, structured layout, and
              reusable components. The goal was to build a smooth, minimal, and
              professional personal branding website.
            </p>
          </div>
        </div>
        <div className="work-item">
          <img
            src="/Spotify.png"
            alt="Spotify Music Player Clone"
            className="work-image"
          />
          <div className="work-content">
            <h3>Spotify music player clone </h3>
            <div className="year-type">
              <span className="year-badge">2024</span> HTML,CSS,JavaScript
            </div>
            <p className="work-description">
              A front-end clone of Spotify’s interface featuring a clean layout,
              music player controls, and a responsive design. I created this
              project to practice DOM manipulation, audio controls, and building
              modern UI layouts from scratch.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedWorks;
