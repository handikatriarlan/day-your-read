import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { getInitials } from '../../utils/helpers';
import './Layout.css';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="layout">
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-brand">
            <h1 className="navbar-title">Day Your Read</h1>
          </div>

          <button
            className="navbar-toggle"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            aria-label="Toggle menu"
          >
            ☰
          </button>

          <div className={`navbar-menu ${showMobileMenu ? 'navbar-menu-active' : ''}`}>
            <NavLink
              to="/dashboard"
              className={({ isActive }) => `navbar-link ${isActive ? 'navbar-link-active' : ''}`}
              onClick={() => setShowMobileMenu(false)}
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/diaries"
              className={({ isActive }) => `navbar-link ${isActive ? 'navbar-link-active' : ''}`}
              onClick={() => setShowMobileMenu(false)}
            >
              All Entries
            </NavLink>
            <NavLink
              to="/tags"
              className={({ isActive }) => `navbar-link ${isActive ? 'navbar-link-active' : ''}`}
              onClick={() => setShowMobileMenu(false)}
            >
              Tags
            </NavLink>

            <div className="navbar-divider" />

            <NavLink
              to="/profile"
              className={({ isActive }) => `navbar-link ${isActive ? 'navbar-link-active' : ''}`}
              onClick={() => setShowMobileMenu(false)}
            >
              <div className="navbar-avatar">{user ? getInitials(user.name || user.username) : 'U'}</div>
              <span className="navbar-username">{user?.username}</span>
            </NavLink>

            <button className="navbar-logout" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="main-content">{children}</main>
    </div>
  );
};
