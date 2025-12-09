import { useState } from "react";
import "../style/Header.css";
import logo from "../assets/logo.png";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* TOP BAR */}
      <div className="topbar">
        <p>Register Yourself As An Amrutam Doctor</p>

        <button className="topbar-btn">
          <img src="/src/assets/user.svg" alt="join-icon" className="icon-img" />
          Join Now
        </button>
      </div>

      {/* MAIN HEADER */}
      <header className="main-header">

        {/* LOGO */}
        <img src={logo} alt="Amrutam Logo" className="logo-img" />

        {/* MOBILE MENU ICON */}
        <div
          className="mobile-menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <img src="/src/assets/close.png" className="menu-icon-img" />
          ) : (
            <img src="/src/assets/hamburger.png" className="menu-icon-img" />
          )}
        </div>

        {/* NAVIGATION MENU */}
        <nav className={`nav-menu ${menuOpen ? "menu-open" : ""}`}>
          <a href="#">About Us</a>
          <a href="#">Onboarding</a>
          <a href="#">FAQ</a>
          <a href="#">Testimonials</a>
        </nav>
      </header>
    </>
  );
}
