import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import './styles/Layout.css'

const Layout = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault()
    navigate('/login')
  } 
  return (
    <>
      <nav>
        <div className="logo">
          <h1>miniBlog</h1>
        </div>
        <div className="center-item">
            <ul>
                <li><NavLink to="/">Home</NavLink></li>
                <li><NavLink to="/about">About</NavLink></li>
                <li><NavLink to="/articles">Articles</NavLink></li>
                <li><NavLink to="/contact">Contact</NavLink></li>
                <li><NavLink to="/help">Help</NavLink></li>
            </ul>
        </div>
        <div className="login-item">
          <button className="login-btn" onClick={handleLogin}>
            Login
          </button>
        </div>
      </nav>

      <div className="content">
        <Outlet/>
      </div>
    </>
  );
};

export default Layout;
