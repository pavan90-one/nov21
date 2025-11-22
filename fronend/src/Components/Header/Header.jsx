import { NavLink, Link } from "react-router-dom";

function Header() {
  const navLinkClass = ({ isActive }) =>
    isActive ? "nav-link active fw-bold text-primary" : "nav-link";

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm sticky-top">
      <div className="container-fluid">

        {/* Logo */}
        <Link to="/" className="navbar-brand d-flex align-items-center gap-2">
          <i className="bi bi-basket2-fill text-primary fs-4"></i>
          <span className="fw-bold">PR Market</span>
        </Link>

        {/* Toggler */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-lg-3">

            <li className="nav-item">
              <NavLink to="/" end className={navLinkClass}>
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/About" end className={navLinkClass}>
                About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/Contact" end className={navLinkClass}>
                Contact
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/users" end className={navLinkClass}>
                Users
              </NavLink>
            </li>

          </ul>

          {/* Right Side Buttons */}
          <div className="d-flex">
            <NavLink to="/Login" className="btn btn-primary btn-sm px-4">
              Login
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Header;
