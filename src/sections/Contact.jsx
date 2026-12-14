import "../styles/Contact.css";

import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="contact"
    >
      <div className="contact-container">

        {/* <span className="contact-tag">
          CONTACT
        </span> */}

        <h2>
          Hai să construim ceva împreună.
        </h2>

        <p>
          Dacă ai un proiect, o idee sau dorești
          o colaborare, sunt deschis să discutăm.
        </p>

        <div className="contact-cards">

          <a
            href="mailto:emailul_tau@gmail.com"
            className="contact-card"
          >
            <FaEnvelope />

            <h3>Email</h3>

            <span>
              <email>stefaniapodeanu1@gmail.com</email>
            </span>
          </a>

          <a
            href="www.linkedin.com/in/podeanu-stefania27"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <FaLinkedin />

            <h3>LinkedIn</h3>

            <span>
              Podeanu Stefania
            </span>
          </a>

          <a
            href="https://github.com/PodeanuAdriana"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <FaGithub />

            <h3>GitHub</h3>

            <span>
              Vezi proiectele mele
            </span>
          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;