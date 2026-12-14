import "../styles/Experience.css";
import { motion } from "framer-motion";
import FadeInSection from "../components/FadeInSection";

const experiences = [
  {
    year: "2025",
    title: "Full Stack Developer",
    company: "Companie",
    description:
      "Dezvoltare aplicații React, Node.js și baze de date."
  },
  {
    year: "2024",
    title: "Frontend Developer",
    company: "Companie",
    description:
      "Creare interfețe moderne și responsive."
  },
  {
    year: "2023",
    title: "Intern Developer",
    company: "Companie",
    description:
      "Primele proiecte comerciale și experiență practică."
  }
];

function Experience() {
  return (
    <section
      id="experience"
      className="experience"
    >
      <div className="experience-container">

        <h2>
          Experiență Profesională
        </h2>

        <div className="timeline">

          {experiences.map((item, index) => (
            <motion.div
              key={index}
              className={`timeline-row ${
                index % 2 === 0
                  ? "left"
                  : "right"
              }`}
              initial={{
                opacity: 0,
                x:
                  index % 2 === 0
                    ? -100
                    : 100
              }}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              viewport={{
                once: true,
                amount: 0.3
              }}
              transition={{
                duration: 0.8
              }}
            >
              <div className="timeline-card">

                <span className="year">
                  {item.year}
                </span>

                <h3>
                  {item.title}
                </h3>

                <h4>
                  {item.company}
                </h4>

                <p>
                  {item.description}
                </p>

              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Experience;