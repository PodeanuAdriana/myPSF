import "../styles/Projects.css";
import olimpiaVideo from "../assets/olimpIA.mp4";
import Jarvisimg from "../assets/jarvis.png";
import { motion } from "framer-motion";
import { useState } from "react";

const projects = [
  {
    title: "Jarvis",

    period: "Iulie 2026 - August 2026",

    description:
      "Asistent online care poate realiza calcule simple, poate vorbi in engleza, romana,spaniola,germana si franceza, poate lansa cautari pe internet folosindu-se de anumite cuvinte cheie.",

    technologies: [
     "Python",
      "Mistral",
      "Olama"
    ],
    image: Jarvisimg
  },

  {
    title: "OlimpIA",

    period: "Ianuarie 2025 - Iulie 2026",

    description:
      "Sistem de recunoastere a emotiilor dintr-un text, incadrarea utilizatorului intr-un arhetip/tipologie dominanta, caracterizarea acesteia in functie de punctele slabe si forte ale categoriei.",

    technologies: [
      "Python",
      "",
      ""
    ],
     video: olimpiaVideo
  },

  {
    title: "Websracpy",

    period: "Martie 2025 - Aprilie 2025",

    description:
      "Dezvoltarea unui script care face posibila reluarea de date de pe diverse site-uri. Prelucrarea si analizarea datelor cu ajutorul unor metode statistice, pentru determinarea corelatiilor.",

    technologies: [
      "Python",
      "Pandas/Numpy/Matplotlib",
      "Selenium"
    ]
  }
];

function Projects() {
    const [selectedVideo, setSelectedVideo] =useState(null);
  return (
    <section
      id="projects"
      className="projects"
    >
      <h2 id="titlu_mare">
        Proiecte & Tehnologii
      </h2>

      <div className="projects-container">

        {projects.map((project, index) => (
<motion.div
  key={index}
  className="project-card"

  whileHover={{
    y: -10,
    scale: 1.02
  }}

  onHoverStart={(e) => {
    const video =
      e.currentTarget.querySelector("video");

    if(video){
      video.play();
    }
  }}

  onHoverEnd={(e) => {
    const video =
      e.currentTarget.querySelector("video");

    if(video){
      video.pause();
      video.currentTime = 0;
    }
  }}

  transition={{
    duration: 0.3
  }}
>

            <div className="project-content">

              <div className="project-left">

                <span className="project-period">
                  {project.period}
                </span>

                <h3>
                  {project.title}
                </h3>

                <p>
                  {project.description}
                </p>

                <div className="technologies">

                  {project.technologies.map(
                    (tech) => (
                      <span
                        key={tech}
                        className="tech-badge"
                      >
                        {tech}
                      </span>
                    )
                  )}

                </div>

                <div className="project-buttons">

                  <button>
                    GitHub
                  </button>

                  <button>
                    Demo
                  </button>

                </div>

              </div>

              <div className="project-right">

                <div className="video-frame">

  <video
  src={project.video}
  className="project-video"
  muted
  loop
  playsInline
  preload="metadata"
   onClick={() =>
    setSelectedVideo(project.video)
  }
  onMouseEnter={(e) => e.target.play()}
  onMouseLeave={(e) => {
    e.target.pause();
    e.target.currentTime = 0;
  }}
/>

                </div>

              </div>

            </div>

          </motion.div>

        ))}

      </div>
      {
  selectedVideo && (

    <div
      className="video-modal"
      onClick={() =>
        setSelectedVideo(null)
      }
    >

      <div
        className="video-modal-content"
        onClick={(e) =>
          e.stopPropagation()
        }
      >

        <button
          className="close-modal"
          onClick={() =>
            setSelectedVideo(null)
          }
        >
          ✕
        </button>

        <video
          src={selectedVideo}
          controls
          autoPlay
          className="full-video"
        />

      </div>

    </div>

  )
}
    </section>
  );
}

export default Projects;