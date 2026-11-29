
import { useState } from "react";
import { NavLink } from "react-router";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "./PublicNavbar.css";
import { useTranslation } from "react-i18next";

const PublicNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Find Us", path: "/#find-us" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];
  const { i18n } = useTranslation();

  const changeLanguage = (language) => {
    i18n.changeLanguage(language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="public-navbar">
      <div className="public-navbar-inner">

        <NavLink to="/" className="public-brand" onClick={closeMenu}>
          <div className="public-brand-logo">
            <img src="/images/MH_logo.png" alt="MH Logo" />
          </div>

          <div className="public-brand-text">
            <span className="public-brand-name">Moment Haus</span>
            <span className="public-brand-tagline">
              MADE TO REMEMBER
            </span>
          </div>
        </NavLink>

        <button
          className="public-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className="language-switcher">
          <button
            className={i18n.language === "en" ? "active" : ""}
            onClick={() => changeLanguage("en")}
          >
            EN
          </button>

          <span>|</span>

          <button
            className={i18n.language === "ar" ? "active" : ""}
            onClick={() => changeLanguage("ar")}
          >
            العربية
          </button>
        </div>

        <nav className={`public-nav ${menuOpen ? "open" : ""}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive
                  ? "public-nav-link active"
                  : "public-nav-link"
              }
            >
              {item.name}
            </NavLink>
          ))}

          <NavLink
            to="/packages"
            onClick={closeMenu}
            className="public-booking-link"
          >
            <span>Booking</span>
            <ArrowUpRight size={15} />
          </NavLink>
        </nav>

      </div>

      <div className="public-navbar-decoration" />
    </header>
  );
};

export default PublicNavbar;

