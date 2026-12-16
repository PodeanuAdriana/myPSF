import { useContext } from "react";

import { ThemeContext } from "../context/ThemeContext";

import { FaMoon, FaSun } from "react-icons/fa";

export default function ThemeToggle() {

  const { theme, toggleTheme } =
    useContext(ThemeContext);

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
    >
      {
        theme === "dark"
          ? <FaSun />
          : <FaMoon />
      }
    </button>
  );
}