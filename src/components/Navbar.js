import { useState } from 'react';
import { Link } from 'react-router-dom';
import { navigationLinks } from '../Data/navigation';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-dark border-top border-secondary" aria-label="Main navigation">
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/" onClick={() => setMenuOpen(false)}>
          <img
            className="navbar-logo"
            src={`${process.env.PUBLIC_URL}/images/logo.png`}
            alt=""
            width="52"
            height="40"
          />
          2MJ Motorbike Rental
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          aria-controls="main-navigation"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className={`collapse navbar-collapse${menuOpen ? ' show' : ''}`} id="main-navigation">
          <ul className="navbar-nav ms-auto">
            {navigationLinks.map((link) => (
              <li className="nav-item" key={link.path}>
                <Link className="nav-link" to={link.path} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;