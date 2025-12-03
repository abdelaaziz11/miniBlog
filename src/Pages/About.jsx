import React from "react";
import "../styles/About.css";

const About = () => {
  return (
    <div className="about">
      <h1>À propos</h1>
      <h3>Objectif pédagogique du mini-projet</h3>
      <p>
        Ce mini-projet a pour but de permettre aux étudiants d’appliquer leurs
        connaissances de React en construisant une application complète avec
        plusieurs pages. L’accent est mis sur l’apprentissage de React Router
        pour gérer la navigation et les routes dynamiques, ainsi que sur Redux
        (ou Redux Toolkit) pour gérer l’état global de l’application. L’objectif
        est de comprendre comment structurer une application React moderne,
        gérer l’authentification, les routes protégées, et partager des données
        entre différents composants de manière efficace.
      </p>
    </div>
  );
};

export default About;
