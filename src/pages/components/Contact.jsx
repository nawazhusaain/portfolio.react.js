import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact">
      <main>
        <section className="contact-header">
          <h1>Contact Me</h1>
        </section>
        <section className="contact-details">
          <div className="contact-item">
            <h2>Phone</h2>
            <p>+916287370785</p>
          </div>
          <div className="contact-item">
            <h2>Email</h2>
            <a href="mailto:walkersam738@gmail.com">walkersam738@gmail.com</a>
          </div>
          <div className="contact-item">
            <h2>LinkedIn</h2>
            <a
              href="https://www.linkedin.com/in/nawaz-hussain-250350289/"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/nawaz-hussain-250350289
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Contact;
