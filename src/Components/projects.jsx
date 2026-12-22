

import React from "react";

const projects = [
  {
    title: "Personal Portfolio Website",
    description:
      "Designed and developed a responsive personal portfolio website using React and CSS to showcase my technical skills, projects, education, and achievements.",
    technologies: ["React", "CSS", "JavaScript"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section container">
      <p className="eyebrow">SOME THINGS I'VE BUILT</p>

      <h2 className="section-title">My Projects</h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <div className="project-icon">&lt;/&gt;</div>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-tech">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
