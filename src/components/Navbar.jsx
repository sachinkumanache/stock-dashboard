import React, { useState, useContext, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";

export default function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path ? { fontWeight: "700" } : {};

  // Auto-close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <nav className={`nav-bar ${theme}`}>
      <div className="nav-container">

        {/* LOGO */}
        <Link
          to="/"
          className="nav-logo"
          onClick={() => setMenuOpen(false)}
        >
          StockDash
        </Link>

        {/* HAMBURGER BUTTON */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* NAV LINKS */}
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <Link
            to="/"
            className="nav-link"
            style={isActive("/")}
            onClick={() => setMenuOpen(false)}
          >
            Dashboard
          </Link>

          <Link
            to="/about"
            className="nav-link"
            style={isActive("/about")}
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>

          {/* DARK/LIGHT TOGGLE */}
          <button
            className="theme-toggle"
            onClick={() => {
              toggleTheme();
              setMenuOpen(false);
            }}
          >
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>
      </div>
    </nav>
  );
}
