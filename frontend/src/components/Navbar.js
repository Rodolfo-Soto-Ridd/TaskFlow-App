import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const getAvatarUrl = () => {
    if (user?.avatar) {
      return `http://localhost:5000${user.avatar}`;
    }
    return null;
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/dashboard" className="navbar-brand">
          <span className="brand-icon">📋</span>
          TaskFlow
        </Link>

        <div className="navbar-menu">
          <Link to="/dashboard" className="navbar-link">
            Dashboard
          </Link>
          <Link to="/projects" className="navbar-link">
            Projects
          </Link>
          <Link to="/tasks" className="navbar-link">
            My Tasks
          </Link>

          <div className="navbar-user">
            <div className="user-info">
              {getAvatarUrl() ? (
                <img
                  src={getAvatarUrl()}
                  alt="Avatar"
                  className="user-avatar"
                />
              ) : (
                <div className="user-avatar-placeholder">
                  {user?.username?.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="user-details">
                <div className="user-name">
                  {user?.firstName || user?.username}
                </div>
                <div className="user-role">{user?.role}</div>
              </div>
            </div>

            <div className="user-dropdown">
              <Link to="/profile" className="dropdown-item">
                Profile
              </Link>
              <button onClick={handleLogout} className="dropdown-item">
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;