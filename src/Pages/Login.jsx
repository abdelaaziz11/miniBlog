import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import '../styles/Login.css'

const Login = ({onLogin}) => {
  const [email, setEmail] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from || null;
  const isAuth = useSelector(state => state.auth.isAuth)

  if (isAuth) {
    return <Navigate to={"/admin"} replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(email);

    if (from) {
        navigate(from, {replace: true});
    } else {
        navigate('/admin', {replace: true});
    }
  }

  return (
    <div className="connexion">
      <h2>Connexion</h2>

      {from && (
        <p>Vous devez être connecté pour accéder à : {from}</p>
      )}

      <form onSubmit={handleSubmit} className="onlogin-form">
        <input
          type="email"
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit" className="seconnecte-btn">Se connecter</button>
      </form>
    </div>
  );
};

export default Login;
