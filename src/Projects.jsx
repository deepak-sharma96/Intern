import { useState } from "react";
import burgerImg from "./assets/slices.png";
import calendlyImg from "./assets/photo.png";
import developerImg from "./assets/darkweb.png";
import "./Projects.css";

const filters = ["Web Design", "Product Design", "Animation", "Graphic Design"];

const projects = [
  {
    title: "Food Delivery App",
    image: burgerImg,
  },
  {
    title: "Calendly Landing Page",
    image: calendlyImg,
  },
  {
    title: "Developer Platform",
    image: developerImg,
  },
];

function Projects() {
  const [activeDot, setActiveDot] = useState(0);

  return (
    <section className="projects-page" id="projects">
      <div className="projects-page__inner">
        <h2 className="projects-page__title">My Projects</h2>

        <div className="projects-page__filters">
          {filters.map((filter) => (
            <button className="projects-page__filter" key={filter} type="button">
              {filter}
            </button>
          ))}
        </div>

        <div className="projects-page__cards">
          {projects.map((project) => (
            <article className="projects-page__card" key={project.title}>
              <h3 className="projects-page__card-heading">{project.title}</h3>

              <div className="projects-page__image-wrap">
                <img
                  src={project.image}
                  alt={project.title}
                  className="projects-page__image"
                />
              </div>

              <button
                className="projects-page__card-arrow"
                type="button"
                aria-label={`Open ${project.title}`}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M7 17L17 7M17 7H8M17 7v9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </article>
          ))}
        </div>

        <div className="projects-page__dots">
          {[0, 1, 2, 3].map((dot) => (
            <button
              key={dot}
              type="button"
              className={`projects-page__dot ${activeDot === dot ? "is-active" : ""}`}
              aria-label={`Slide ${dot + 1}`}
              onClick={() => setActiveDot(dot)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
