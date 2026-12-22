
import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="section container">
      <p className="eyebrow">LET'S CONNECT</p>

      <h2 className="section-title">Get In Touch</h2>

      <div className="contact-card">
        <div className="linkedin-icon">💼</div>

        <h3>Let's Connect on LinkedIn!</h3>

        <p>
          I'm always open to connecting with fellow students,
          developers, and professionals. Feel free to reach out
          to exchange ideas, explore opportunities, or discuss
          technology and software development.
        </p>

        <a
          href="https://www.linkedin.com/in/dheemahi-jampani/"
          target="_blank"
          rel="noopener noreferrer"
          className="linkedin-button"
        >
          <span className="linkedin-symbol">in</span>
          Connect on LinkedIn
        </a>
      </div>
    </section>
  );
}
