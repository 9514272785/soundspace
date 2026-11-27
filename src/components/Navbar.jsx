import React from "react";
import { Headphones, Library, Home, Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Navbar({ menuOpen, setMenuOpen }) {
  return (
    <header className="topbar">
      <button className="mobile-menu icon-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
      <NavLink to="/" className="brand">
        <span className="brand-mark"><Headphones size={21} /></span>
        <span>sound<span>space</span></span>
      </NavLink>
      <nav className="top-links">
        <NavLink to="/" end><Home size={16} /> Home</NavLink>
        <NavLink to="/library"><Library size={16} /> Library</NavLink>
      </nav>
      <div className="topbar-right"><span className="status-dot"></span> Your music universe</div>
    </header>
  );
}
