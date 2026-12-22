
import React from "react";

const certifications = [
  {
    title: "My 2027: Make It Happen Night",
    organization: "Google Student Ambassador Program",
    date: "10 December 2026",
    type: "Participation",
    image: "/certificates/google-event.jpg",
  },
  {
    title: "Mobile App Development Contest – 2026",
    organization: "Sreenidhi University",
    date: "27–28 February 2026",
    type: "Winner",
    image: "/certificates/mobile-app-winner.jpg",
  },
  {
    title: "Programming through Python",
    organization: "CodeChef",
    date: "23 October 2026",
    type: "Certificate of Completion",
    image: "/certificates/python-codechef.jpg",
  },
  {
    title: "Full Stack Development – Front End",
    organization: "CodeChef",
    date: "26 October 2026",
    type: "Certificate of Completion",
    image: "/certificates/frontend-codechef.jpg",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="section container">
      <p className="eyebrow">LEARNING AND ACHIEVEMENTS</p>

      <h2 className="section-title">My Certifications</h2>

      <div className="certifications-grid">
        {certifications.map((certificate) => (
          <a
            href={certificate.image}
            target="_blank"
            rel="noopener noreferrer"
            className="certification-card"
            key={certificate.title}
            aria-label={`View ${certificate.title} certificate`}
          >
            <div className="certification-image">
              <img
                src={certificate.image}
                alt={`${certificate.title} certificate`}
                loading="lazy"
              />
            </div>

            <div className="certification-info">
              <span className="certification-type">
                {certificate.type}
              </span>

              <h3>{certificate.title}</h3>

              <p>{certificate.organization}</p>

              <span className="certification-date">
                {certificate.date}
              </span>

              <span className="view-certificate">
                View Certificate ↗
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
