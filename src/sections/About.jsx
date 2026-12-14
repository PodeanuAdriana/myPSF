import "../styles/About.css";
import FadeInSection from "../components/FadeInSection";
import { motion } from "framer-motion";
function About() {
  return (
    <section
      id="about"
      className="about"
    >
      <motion.div
        className="about-header"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {/* <span className="about-tag">
          CINE SUNT
        </span> */}

        <h2>
          Construiesc aplicații moderne,
          performante și orientate către utilizator.
        </h2>

        <p>
          Sunt pasionat de dezvoltarea software și de
          transformarea ideilor în aplicații web reale,
          scalabile și ușor de utilizat. Îmi place să
          construiesc atât frontend-uri intuitive cât și
          backend-uri robuste, folosind tehnologii moderne.
        </p>
      </motion.div>

      <div className="about-cards">

        <motion.div
          className="about-card"
          whileHover={{
            y: -10
          }}
        >
          <div className="icon">
            💡
          </div>

          <h3>Problem Solver</h3>

          <p>
            Analizez cerințele și construiesc soluții
            practice și eficiente pentru probleme reale.
          </p>
        </motion.div>

        <motion.div
          className="about-card"
          whileHover={{
            y: -10
          }}
        >
          <div className="icon">
            🚀
          </div>

          <h3>Full Stack Developer</h3>

          <p>
            Dezvolt aplicații complete folosind React,
            Node.js și baze de date moderne.
          </p>
        </motion.div>

        <motion.div
          className="about-card"
          whileHover={{
            y: -10
          }}
        >
          <div className="icon">
            🤝
          </div>

          <h3>Partener de Încredere</h3>

          <p>
            Pun accent pe comunicare, mentenanță și
            livrarea unor produse de calitate.
          </p>
        </motion.div>

      </div>

      <div className="tech-stack">

        <span>React</span>
        <span>JavaScript</span>
        <span>Node.js</span>
        <span>Java</span>
        <span>Spring</span>
        <span>SQL</span>
        <span>MongoDB</span>
        <span>Docker</span>
        <span>Git</span>

      </div>
      </section>
  );
}

export default About;