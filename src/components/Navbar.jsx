import "../styles/Navbar.css";
import logo from "../assets/logo.png";
import { FaBars } from "react-icons/fa";

function Navbar({ setSidebarOpen }) {
  return (
    <nav className="navbar">
      <div className="logo">
        <img
    src={logo}
    alt="Logo"
    className="logo-image"
  />
      </div>

      <button
        className="menu-btn"
        onClick={() => setSidebarOpen(true)}
      >
        <FaBars />
      </button>
    </nav>
  );
}

export default Navbar;