import { useState } from "react";
import "../assets/css/Header.css";

import logo from "../assets/images/logo.png";
import menuIcon from "../assets/images/menu.svg";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sc-header">
      <div className="sc-header__row">

        {/* Logo Column */}
        <div className="sc-header__col sc-header__col--logo">
          <img src={logo} alt="SOFCODTEC" className="sc-header__logo" />
        </div>

        {/* Menu Column */}
        <div className={`sc-header__col sc-header__col--menu ${menuOpen ? "sc-header__menu--open" : ""}`}>
          <nav className="sc-header__nav">
            <a href="#services" className="sc-header__menu-btn">Services</a>
            <a href="#our-work" className="sc-header__menu-btn">Our Work</a>
            <a href="#process" className="sc-header__menu-btn">Process</a>
            <a href="#faq" className="sc-header__menu-btn">FAQs</a>
          </nav>
        </div>

        {/* CTA Column */}
        <div className="sc-header__col sc-header__col--cta">
          <a href="https://calendly.com/sofcodtec/quick-discovery-call" className="sc-header__cta-btn">
            Book Your Free Meeting
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="sc-header__mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <img src={menuIcon} alt="menu" />
        </button>

      </div>
    </header>
  );
}

export default Header;