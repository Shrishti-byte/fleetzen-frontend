import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

function Logo() {
  return <div className="brand-logo">FZ</div>;
}

export default function Navbar() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false); // close mobile menu after navigation
  };

  return (
    <header className="navbar">
      <div className="container wrap">
        <div className="brand">
          <Logo />
          <span>FleetZen</span>
        </div>

        {/* Desktop Links */}
        <nav className="nav-links">
          <Link
            to="/"
            className={pathname === "/" ? "active" : ""}
          >
            HOME
          </Link>
          <Link
            to="/PRODUCTS"
            className={pathname === "PRODUCTS" ? "active" : ""}
          >
            PRODUCTS
          </Link>
          <Link
            to="/CONTACT"
            className={pathname === "/CONTACT" ? "active" : ""}
          >
            CONTACT US
          </Link>
        </nav>

        {/* Hamburger button */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      <nav className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <Link to="/" onClick={handleLinkClick} className={pathname === "/" ? "active" : ""}>
          HOME
        </Link>
        <Link to="/products" onClick={handleLinkClick} className={pathname === "/products" ? "active" : ""}>
          PRODUCTS
        </Link>
        <Link to="/Contact" onClick={handleLinkClick} className={pathname === "/Contact" ? "active" : ""}>
          CONTACT US
        </Link>
      </nav>

      <div className="banner">
        FleetZen is an all-in-one smart bus management platform for schools
      </div>
    </header>
  );
}
