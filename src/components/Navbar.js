import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo on left */}
        <Link to="/" className="navbar-logo">
          <img 
            src="/images/Union.png" 
            alt="NFTme Logo" 
            className="logo-icon-img"
          />
        </Link>

        {/* Nav menu in center */}
        <ul className={`nav-menu ${menuOpen ? "active" : ""}`}>
          <li><Link to="/" onClick={() => setMenuOpen(false)}>About us</Link></li>
          <li><Link to="/features" onClick={() => setMenuOpen(false)}>Marketplace</Link></li>
          <li><Link to="/about" onClick={() => setMenuOpen(false)}>Artists</Link></li>
          <li><Link to="/pricing" onClick={() => setMenuOpen(false)}>Contact</Link></li>
        </ul>

        {/* Right side: Connect Wallet + Hamburger */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button className="connect-wallet">Connect Wallet</button>
          <button
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
