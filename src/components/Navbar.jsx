import { Link, NavLink } from 'react-router-dom';

function Navbar({ registrationCount }) {
  return (
    <header className="navbar-shell">
      <nav className="navbar container">
        <Link to="/" className="brand-mark" aria-label="WorkshopHub home">
          <span className="brand-icon">W</span>
          <div>
            <p>WorkshopHub</p>
            <span>Learn. Register. Grow.</span>
          </div>
        </Link>

        <div className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/workshops">Workshops</NavLink>
          <NavLink to="/admin">Admin</NavLink>
        </div>

        <div className="nav-chip">Registrations: {registrationCount}</div>
      </nav>
    </header>
  );
}

export default Navbar;