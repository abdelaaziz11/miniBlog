import React from "react";
import { Link } from "react-router-dom";
import '../styles/NotFound.css'

const NotFound = () => {
  return (
    <div className="not-found">
      <h1>404 Page introuvable.</h1>
      <Link to={"/"}>Back to home page</Link>
    </div>
  );
};

export default NotFound;
