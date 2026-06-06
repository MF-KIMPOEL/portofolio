import { useState } from "react";
import "./Navbar.css";

const LINKS = [
  { id: "home",         label: "Home" },
  { id: "about",        label: "About" },
  { id: "projects",     label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact",      label: "Contact" },
];

export default function Navbar({ current, navigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (id) => {
    navigate(id);
    setMenuOpen(false);
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-logo" onClick={() => go("home")}>
          Rigel<span>.</span>
        </div>

        <ul className="nav-links">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href="#"
                className={current === l.id ? "active" : ""}
                onClick={(e) => { e.preventDefault(); go(l.id); }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button className="nav-cta" onClick={() => go("contact")}>
          Contact Me
        </button>

        <div
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </div>
      </nav>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {LINKS.map((l) => (
          <a
            key={l.id}
            href="#"
            className={current === l.id ? "active" : ""}
            onClick={(e) => { e.preventDefault(); go(l.id); }}
          >
            {l.label}
          </a>
        ))}
      </div>
    </>
  );
}
