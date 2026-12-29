// import "../styles/Services.css";

// import { motion } from "framer-motion";

// const services = [
//   {
//     title: "Website Start",

//     description:
//       "Soluția ideală pentru persoane fizice și afaceri aflate la început.",

//     features: [
//       "Website de prezentare",
//       "Design responsive",
//       "Formular de contact",
//       "SEO de bază",
//       "Publicare online"
//     ]
//   },

//   {
//     title: "Business Website",

//     featured: true,

//     description:
//       "Pachetul recomandat pentru firme care doresc o prezență profesională online.",

//     features: [
//       "Website profesional",
//       "Panou administrare",
//       "SEO avansat",
//       "Optimizare performanță",
//       "Integrare servicii externe",
//       "Suport la lansare"
//     ]
//   },

//   {
//     title: "Aplicații Custom",

//     description:
//       "Dezvoltare aplicații web personalizate și soluții software dedicate.",

//     features: [
//       "React",
//       "Node.js",
//       "MongoDB",
//       "Autentificare utilizatori",
//       "API-uri externe",
//       "Funcționalități personalizate"
//     ]
//   },

//   {
//     title: "Training & Support",

//     description:
//       "Mentorat, cursuri și suport tehnic pentru dezvoltatori sau echipe.",

//     features: [
//       "Cursuri React",
//       "Mentorat individual",
//       "Code Review",
//       "Debugging Live",
//       "Training pentru echipe",
//       "Suport tehnic"
//     ]
//   }
// ];

// function Services({ onOpenQuote }) {
//   return (
//     <section
//       id="services"
//       className="services"
//     >
//       <h2>Servicii Oferite</h2>

//       <div className="services-grid">

//         {services.map((service) => (

//           <motion.div
//             key={service.title}

//             className={`service-card ${
//               service.featured ? "featured" : ""
//             }`}

//             whileHover={{
//               y: -15,
//               scale: 1.04
//             }}

//             transition={{
//               duration: 0.3
//             }}
//           >

//             {/* RECOMMENDED BADGE */}

//             {service.featured && (
//               <span className="recommended-badge">
//                 Recomandat
//               </span>
//             )}

//             {/* SERVICE TITLE */}

//             <h3>{service.title}</h3>

//             {/* SERVICE DESCRIPTION */}

//             <p className="service-description">
//               {service.description}
//             </p>

//             {/* SERVICE FEATURES */}

//             <ul>
//               {service.features.map((feature) => (
//                 <li key={feature}>
//                   ★ {feature}
//                 </li>
//               ))}
//             </ul>

//             {/* OPEN QUOTE MODAL */}

//             <button
//               type="button"
//               className="service-btn"
//               onClick={() => onOpenQuote(service.title)}
//             >
//               Solicită ofertă
//             </button>

//           </motion.div>

//         ))}

//       </div>
//     </section>
//   );
// }

// export default Services;