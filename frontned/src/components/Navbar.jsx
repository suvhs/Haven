import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../css/NavBar.css";

export default function Navbar() {
  const { user, logout }=useAuth();
  const location=useLocation();
  const navigate=useNavigate();

  const handleLogout=() => { logout(); navigate("/login"); };

  const navLink=(to, label) => {
    const active = location.pathname === to;
    return (
      <Link to={to} className={`nav__link ${active ? "nav__link--active" : ""}`}>
        {label}
      </Link>
    );
  };

  return (
    <header className="navbar">
      <nav className="navbar__inner">

        <Link to="/dashboard" className="navbar__brand">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M11 2L2 9.5V20h6v-5.5h6V20h6V9.5L11 2Z" fill="#c4622d" />
          </svg>
          <span className="navbar__brand-name">Haven</span>
        </Link>

        <div className="navbar__links">
          {navLink("/dashboard", "My Favourites")}
          {navLink("/properties", "Browse")}
        </div>

        <div className="navbar__right">
          <span className="navbar__user">
            {user?.name}
            <span className="navbar__role">{user?.role}</span>
          </span>
          <button
            className="navbar__logout"
            onClick={handleLogout}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#c4622d"; e.currentTarget.style.color = "#c4622d"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "#ddd"; e.currentTarget.style.color = "#555"; }}
          >
            Log out
          </button>
        </div>

      </nav>
    </header>
  );
}