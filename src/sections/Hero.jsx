import "../styles/Hero.css";

import { motion } from "framer-motion";

import { Link } from "react-scroll";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">

        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1
          }}
        >
          <p className="hero-subtitle">
            Full Stack Developer
          </p>

          <h1>
            Transform idei în
            <span> experiențe digitale.</span>
          </h1>

          <p className="hero-description">
            Construiesc aplicații web moderne,
            optimizate și scalabile folosind
            React, Node.js și tehnologii actuale.
          </p>

          <div className="hero-buttons">

            <Link
              to="projects"
              smooth={true}
              duration={800}
            >
              <button className="btn-primary">
                Vezi proiectele
              </button>
            </Link>

            <Link
              to="services"
              smooth={true}
              duration={800}
            >
              <button className="btn-secondary">
                Servicii
              </button>
            </Link>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;