import "../styles/Navbar.css";
import logo from "../assets/logo.png";
import { FaBars } from "react-icons/fa";
import ThemeToggle from "./ThemeToggle";

function Navbar({ setSidebarOpen }) {
  return (
    <nav className="navbar">

      {/* LOGO */}
      <div className="logo">
        <img
          src={logo}
          alt="Logo"
          className="logo-image"
        />
      </div>
       {/* HANDWRITTEN MOTTO */}
      <div className="navbar-motto">
        <span>
          Turning ideas into reality
        </span>
      </div>
      {/* RIGHT SIDE ACTIONS */}
      <div className="navbar-actions">

        {/* HAMBURGER MENU */}
        <button
          type="button"
          className="menu-btn"
          aria-label="Open navigation menu"
          onClick={() => setSidebarOpen(true)}
        >
          <FaBars />
        </button>

        {/* DARK / LIGHT TOGGLE */}
        <ThemeToggle />

      </div>

    </nav>
  );
}

export default Navbar;