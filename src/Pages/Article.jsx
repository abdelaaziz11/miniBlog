import React, { useState } from "react";
import { Outlet, useNavigate, useParams } from "react-router-dom";
import articles from "../data/Articles";
import '../styles/Article.css'

const Article = () => {
  const { id } = useParams();
  const data = articles.find((d) => d.id == id);
  const navigate = useNavigate();
  const [showFull, setShowFull] = useState(false);

  
  const contenuSlice = data.contenu.slice(0, 40) + "...";

  const handleSabmit = (e) => {
    e.preventDefault();
    navigate('/articles', {replace: true})
  }

  const showComments = (e) => {
    e.preventDefault();
    navigate('comments', {replace: true})
  }
  if (!data) {
    return (
      <div className="article-aucun">
        <p>Article introuvable</p>
        <button onClick={handleSabmit}>Retour aux articles</button>
      </div>
    );
  }

  return (
    <div className="article">
      <h2>{data.titre}</h2>
      <p>{showFull ? data.contenu : contenuSlice}</p>
      <button className="Lireplus-btn" onClick={()=> setShowFull(!showFull)}>
        {showFull ? "Afficher moins" : "Lire plus" }
      </button>
      <button className="commantaire-btn" onClick={showComments}>Les commantaires</button>
    </div>
  );
};

export default Article;
