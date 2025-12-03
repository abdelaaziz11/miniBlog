import React, { use } from "react";
import { useNavigate } from "react-router-dom";
import '../styles/Home.css'

export const Home = () => {
  const navigate = useNavigate();

  const handleClick = (e) => {
    e.preventDefault();
    navigate("/articles");
  };
  return (
    <>
      <div className="home">
        <h1>Bienvenue sur le Mini-Blog</h1>
        <p>
          Ajoute un texte expliquant qu'il s'agit d'une démo pour React
          Router.
        </p>
        <button onClick={handleClick}>Voir les articles</button>
      </div>
    </>
  );
};
