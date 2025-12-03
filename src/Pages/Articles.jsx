import React, { useState } from "react";
import articles from "../data/Articles";
import { Link, Outlet } from "react-router-dom";
import '../styles/Articles.css'

const Articles = () => {
  const [data, setData] = useState(articles);
  
  return (
    <div className="articles" style={{ display: "flex" }}>
      <ul>
        {data.map((d) => (
          <li key={d.id}>
            <Link to={`/articles/${d.id}`}>
              <h3>{d.titre}</h3>
              {/* <p>{d.contenu}</p> */}
            </Link>
          </li> 
        ))}
      </ul>
      <Outlet />
    </div>
  );
};

export default Articles;
