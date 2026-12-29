import { useState } from "react";
import { useEffect } from "react";
import { testBackendConnection } from "./services/api";

import "./App.css";

// COMPONENTS
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ScrollToTop from "./components/ScrollToTop";
import QuoteModal from "./components/QuoteModal";

// SECTIONS
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
// import Services from "./sections/Services";
import Contact from "./sections/Contact";

function App() {
  useEffect(() => {
  async function checkAPI() {
    try {
      const response = await testBackendConnection();

      console.log("✅ Conexiune reușită:", response);
    } catch (error) {
      console.error("❌ Eroare conexiune API:", error);
    }
  }

  checkAPI();
}, []);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [quoteOpen, setQuoteOpen] = useState(false);

  const [selectedService, setSelectedService] = useState("");

  // Open modal with selected service
  const openQuoteModal = (serviceTitle) => {
    setSelectedService(serviceTitle);
    setQuoteOpen(true);
  };

  // Close modal
  const closeQuoteModal = () => {
    setQuoteOpen(false);
  };

  return (
    <>

      {/* NAVBAR */}

      <Navbar
        setSidebarOpen={setSidebarOpen}
      />

      {/* SIDEBAR */}

      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* MAIN CONTENT */}

      <main>

        <Hero />

        <About />

        <Projects />

        {/* <Services
          onOpenQuote={openQuoteModal}
        /> */}

        <Experience />

        <Contact />

      </main>

      {/* SCROLL TO TOP */}

      <ScrollToTop />

      {/* QUOTE MODAL */}

      <QuoteModal
        isOpen={quoteOpen}
        onClose={closeQuoteModal}
        selectedService={selectedService}
      />

    </>
  );
}

export default App;