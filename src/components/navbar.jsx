import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar({ setIsLoggedIn }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <nav>
      <div className="container" style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '16px' }}>
          <Link to="/home">Accueil</Link>
          <Link to="/projects">Projets</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div style={{ marginLeft: 'auto' }}>
          <button className="btn" onClick={handleLogout}>Déconnexion</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
