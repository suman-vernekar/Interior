import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    setMenuOpen(false);
    navigate('/');
  }

  return (
    <header className="site-header">
      <div className="container navbar">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-badge">HD</span>
          <span>Heritage Design</span>
        </Link>

        <button
          type="button"
          className="mobile-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li>
            <NavLink to="/" end className="nav-link" onClick={() => setMenuOpen(false)}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/interior" className="nav-link" onClick={() => setMenuOpen(false)}>
              Interior Design
            </NavLink>
          </li>
          <li>
            <NavLink to="/gardening" className="nav-link" onClick={() => setMenuOpen(false)}>
              Garden Ideas
            </NavLink>
          </li>
          <li>
            <NavLink to="/dashboard" className="nav-link" onClick={() => setMenuOpen(false)}>
              Saved Activity
            </NavLink>
          </li>
          {menuOpen && (
            <li>
              {user ? (
                <button type="button" className="btn btn-outline btn-sm" onClick={handleLogout}>
                  <LogOut size={15} /> Log Out ({user.firstName})
                </button>
              ) : (
                <Link
                  to="/auth"
                  className="btn btn-primary btn-sm"
                  onClick={() => setMenuOpen(false)}
                >
                  Sign In / Up
                </Link>
              )}
            </li>
          )}
        </ul>

        <div className="nav-actions">
          {user ? (
            <>
              <span className="tag tag-green">
                <User size={14} /> {user.firstName} {user.lastName}
              </span>
              <button type="button" className="btn btn-outline btn-sm" onClick={handleLogout}>
                <LogOut size={15} /> Log Out
              </button>
            </>
          ) : (
            <Link to="/auth" className="btn btn-primary btn-sm">
              Sign In / Register
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
