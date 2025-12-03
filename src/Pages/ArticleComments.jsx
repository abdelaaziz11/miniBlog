import React from "react";
import comments from "../data/Comments";
import articles from "../data/Articles";
import { Link, useParams } from "react-router-dom";
import '../styles/ArticleComments.css'

const ArticleComments = () => {
  const { id } = useParams();
  const articleId = articles.find((a) => a.id == id);
  const fakeComments = comments[id] || [];

  return (
    <div className="article-comment">
      <h2>Commentaires pour l'article {articleId?.titre}</h2>
      {fakeComments.length === 0 ? (
        <p>"Aucun commentaire pour l'instant"</p>
      ) : (
        <ul>
          {fakeComments.map((c, index) => (
            <li key={index}>{c}</li>
          ))}
          <Link to={`/articles/${id}`}>revenir à l'article</Link>
        </ul>
      )}
    </div>
  );
};

export default ArticleComments;
