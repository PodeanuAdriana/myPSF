import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FaTimes } from "react-icons/fa";
import { submitQuote } from "../services/api";
import "../styles/QuoteModal.css";

// INITIAL FORM DATA

const initialForm = {
  name: "",
  email: "",
  company: "",
  service: "",
  budget: "",
  description: ""
};

// AVAILABLE SERVICES

const serviceOptions = [
  "Website Start",
  "Business Website",
  "Aplicații Custom",
  "Training & Support"
];

function QuoteModal({ isOpen, onClose, selectedService = "" }) {

  const [formData, setFormData] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
const [isSubmitting, setIsSubmitting] = useState(false);
const [submitError, setSubmitError] = useState("");
  const closeButtonRef = useRef(null);
  const modalRef = useRef(null);

  // SET SELECTED SERVICE AND RESET FORM WHEN OPENING

  useEffect(() => {
    if (!isOpen) return;

    setFormData({
      ...initialForm,
      service: selectedService
    });

   setSubmitError("");
setIsSubmitting(false);
  }, [isOpen, selectedService]);


  // LOCK SCROLL, HANDLE ESCAPE AND KEYBOARD FOCUS

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;

    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event) => {

      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }

      if (event.key === "Tab" && modalRef.current) {

        const focusableElements =
          modalRef.current.querySelectorAll(
            'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]'
          );

        const elements = Array.from(focusableElements);

        if (elements.length === 0) return;

        const first = elements[0];
        const last = elements[elements.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);

      document.body.style.overflow = previousOverflow;

      document.removeEventListener("keydown", handleKeyDown);

      previousFocus?.focus?.();
    };

  }, [isOpen, onClose]);


  // DO NOT RENDER WHEN CLOSED

  if (!isOpen) return null;


  // HANDLE INPUT CHANGES

  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };


  // HANDLE FORM SUBMISSION

const handleSubmit = async (event) => {
  event.preventDefault();

  if (isSubmitting) return;

  setIsSubmitting(true);
  setSubmitError("");

  try {
    const result = await submitQuote(formData);

    console.log("Răspuns API:", result);

    if (result.success) {
      setSubmitted(true);
    } else {
      throw new Error("API-ul nu a confirmat solicitarea.");
    }

  } catch (error) {
    console.error("Eroare trimitere:", error);

    setSubmitError(
      error.message ||
      "A apărut o eroare. Te rugăm să încerci din nou."
    );

  } finally {
    setIsSubmitting(false);
  }
};


  // CLOSE MODAL

  const handleClose = () => {
    onClose();
  };


  return createPortal(

    <div
      className="quote-overlay"

      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >

      <div
        ref={modalRef}
        className="quote-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-title"
        aria-describedby="quote-description"
      >

        {/* CLOSE BUTTON */}

        <button
          ref={closeButtonRef}
          type="button"
          className="quote-close"
          onClick={handleClose}
          aria-label="Închide formularul"
        >
          <FaTimes />
        </button>


        {/* MODAL HEADER */}

        <div className="quote-modal-header">

          <span className="quote-tag">
            Hai să colaborăm
          </span>

          <h2 id="quote-title">
            Solicită o ofertă
          </h2>

          <p id="quote-description">
            Completează formularul și spune-mi câteva
            detalii despre proiectul tău.
          </p>

        </div>


        {/* FORM SUBMITTED */}

        {submitted ? (

          <div className="quote-success" role="status">

            <h3>
  Solicitare trimisă!
</h3>

<p>
  Solicitarea ta a fost transmisă cu succes.

  Îți mulțumesc pentru interes!
  Te voi contacta în cel mai scurt timp.
</p>
            <button
              type="button"
              className="quote-submit"
              onClick={handleClose}
            >
              Închide
            </button>

          </div>

        ) : (

          <form
            className="quote-form"
            onSubmit={handleSubmit}
          >

            {/* NAME AND EMAIL */}

            <div className="quote-form-row">

              <div className="quote-field">

                <label htmlFor="quote-name">
                  Nume complet *
                </label>

                <input
                  id="quote-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Numele tău"
                  autoComplete="name"
                  maxLength={100}
                  required
                />

              </div>


              <div className="quote-field">

                <label htmlFor="quote-email">
                  Email *
                </label>

                <input
                  id="quote-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="email@exemplu.ro"
                  autoComplete="email"
                  maxLength={254}
                  required
                />

              </div>

            </div>


            {/* COMPANY */}

            <div className="quote-field">

              <label htmlFor="quote-company">
                Companie (opțional)
              </label>

              <input
                id="quote-company"
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Numele companiei"
                autoComplete="organization"
                maxLength={150}
              />

            </div>


            {/* SERVICE AND BUDGET */}

            <div className="quote-form-row">

              {/* SERVICE */}

              <div className="quote-field">

                <label htmlFor="quote-service">
                  Serviciu *
                </label>

                <select
                  id="quote-service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Selectează serviciul
                  </option>

                  {serviceOptions.map((service) => (

                    <option
                      key={service}
                      value={service}
                    >
                      {service}
                    </option>

                  ))}

                </select>

              </div>


              {/* BUDGET */}

              <div className="quote-field">

                <label htmlFor="quote-budget">
                  Buget estimativ
                </label>

                <select
                  id="quote-budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                >

                  <option value="">
                    Selectează bugetul
                  </option>

                  <option value="under1000">
                    Sub 1.000 €
                  </option>

                  <option value="1000-3000">
                    1.000 - 3.000 €
                  </option>

                  <option value="3000-5000">
                    3.000 - 5.000 €
                  </option>

                  <option value="5000+">
                    Peste 5.000 €
                  </option>

                  <option value="unknown">
                    Nu știu încă
                  </option>

                </select>

              </div>

            </div>


            {/* PROJECT DESCRIPTION */}

            <div className="quote-field">

              <label htmlFor="quote-description-input">
                Descrierea proiectului *
              </label>

              <textarea
                id="quote-description-input"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Descrie ideea ta, funcționalitățile dorite și termenul estimativ..."
                rows={5}
                maxLength={5000}
                required
              />

            </div>


            {/* SUBMIT BUTTON */}
{submitError && (
  <p
    role="alert"
    style={{
      color: "#dc2626",
      fontSize: "0.9rem",
      textAlign: "center"
    }}
  >
    {submitError}
  </p>
)}
            <button
  type="submit"
  className="quote-submit"
  disabled={isSubmitting}
>
  {isSubmitting
    ? "Se trimite..."
    : "Trimite solicitarea"}
</button>

          </form>

        )}

      </div>

    </div>,

    document.body
  );
}

export default QuoteModal;