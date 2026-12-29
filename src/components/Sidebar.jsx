import "../styles/Sidebar.css";

import { Link } from "react-scroll";
import { FaTimes } from "react-icons/fa";
import logo from "../assets/logo.png";
function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const menuItems = [
    {
      title: "Cine sunt",
      target: "about"
    },
    {
      title: "Experiență",
      target: "experience"
    },
    {
      title: "Proiecte",
      target: "projects"
    },
    // {
    //   title: "Servicii",
    //   target: "services"
    // },
      {
    title: "Contact",
    target: "contact"
  }
  ];

  return (
    <>
      <div
        className={`overlay ${
          sidebarOpen ? "show" : ""
        }`}
        onClick={() =>
          setSidebarOpen(false)
        }
      />

      <aside
        className={`sidebar ${
          sidebarOpen ? "open" : ""
        }`}
      >
        <button
          className="close-btn"
          onClick={() =>
            setSidebarOpen(false)
          }
        >
          <FaTimes />
        </button>
           <div className="sidebar-logo">
       <img
    src={logo}
    alt="Logo"
    className="sidebar-logo-image"
  />
  </div>
        <ul>
          {menuItems.map((item) => (
            <li key={item.target}>
              <Link
                to={item.target}
                smooth={true}
                duration={800}
                offset={-70}
                onClick={() =>
                  setSidebarOpen(false)
                }
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}

export default Sidebar;