import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <div className="Hero">
      <div className="hero-content">
        <h1> Hi, I am Nawaz Hussain</h1>
        <h2>Frontend Developer | React.js Developer</h2>
        <p>
          I am Nawaz Hussain, a frontend development student pursuing BCA (Full
          Stack Development) from Jaipur National University. I specialize in
          building modern websites using HTML, CSS, JavaScript, React.js, and UI
          tools like Figma.
        </p>
        <div>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
            <button>Download Resume</button>
          </a>
        </div>
      </div>
      <div className="hero-image">
        <div className="img-cont">
          <img src="Image/profle.jpg" />
        </div>
      </div>
    </div>
  );
}

export default Hero;
