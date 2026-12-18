import React from "react";
import { useTheme } from "../context/ThemeContext";
import { NavLink } from "react-router-dom";
import UserMenu from "./UserMenu";


function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <NavLink className="brand" to="/" aria-label="ManifestoWatch home">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <p to="/" className="brand-name">
            MANIFESTO<span>WATCH</span>
          </p>
        </NavLink>

        <div className="nav-links">
          <NavLink to="/states" className="nav-link">States</NavLink>
          <NavLink to="/feed" className="nav-link">Feed</NavLink>
          <NavLink to="/compare" className="nav-link">Compare</NavLink>
          <NavLink to="/tracker" className="nav-link">Tracker</NavLink>
          <NavLink to="/about" className="nav-link">About</NavLink>
        </div>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
          {/* <a className="sign-in-button" href="#sign-in">LogIn</a> */}
          <UserMenu />
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
