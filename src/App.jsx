
import React from "react";

import Navbar from "./Components/Navbar.jsx";
import Home from "./Components/Home.jsx";
import About from "./Components/About.jsx";
import Skills from "./Components/skills.jsx";
import Projects from "./Components/projects.jsx";
import Education from "./Components/Education.jsx";
import Contact from "./Components/contact.jsx";

import "./App.css";

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Home />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Dheemahi. All rights reserved.
        </p>
      </footer>
    </>
  );
}
