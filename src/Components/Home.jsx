```jsx
import React, { useState } from "react";

export default function Home() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="home" className="hero section container">
      <div className="hero-copy">
        <p className="eyebrow">
          HELLO, WELCOME TO MY PORTFOLIO
        </p>

        <h1>
          I'm <span>Dheemahi</span>
        </h1>

        <h2>
          Computer Science Student | Aspiring Software Developer
        </h2>

        <p className="hero-description">
          I am a Computer Science student passionate about software
          development, problem-solving, and exploring modern web
          technologies. I enjoy building practical applications and
          continuously expanding my technical knowledge.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="button">
            View My Projects
          </a>

          <a href="#contact" className="button button-outline">
            Contact Me
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/dheemahi-jampani"
            target="_blank"
            rel="noopener noreferrer"
          >
            🐙 GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/dheemahi-jampani/"
            target="_blank"
            rel="noopener noreferrer"
          >
            💼 LinkedIn
          </a>
        </div>
      </div>

      <div className="hero-art">
        {!imageError ? (
          <img
            src="/profile.jpg"
            alt="Dheemahi profile"
            className="profile-image"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="profile-image">
            Profile image unavailable
          </div>
        )}
      </div>
    </section>
  );
}
```