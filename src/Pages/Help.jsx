import React from "react";
import '../styles/Help.css'

const Help = () => {
  return (
    <div className="help-page">
      <h3>FAQ du Mini-Blog</h3>
      <p>
        1. Qu’est-ce que le Mini-Blog ? Le Mini-Blog est une plateforme qui
        permet de publier, lire et gérer des articles de manière simple et
        rapide. Il peut être utilisé comme outil d’apprentissage ou comme petit
        CMS.{" "}
      </p>
      <p>
        2. Comment créer un article ? Vous devez être connecté pour créer un
        article. Une fois connecté, rendez-vous dans l’onglet “Créer un
        article”, remplissez le formulaire, puis cliquez sur Publier.
      </p>
      <p>
        3. Comment modifier ou supprimer un article ? Seul l’auteur de l’article
        (ou un admin) peut le modifier ou le supprimer. Accédez à l’article,
        puis cliquez sur Modifier ou Supprimer.{" "}
      </p>
      <p>
        4. Comment se connecter au Mini-Blog ? Rendez-vous sur la page Login,
        entrez votre email et votre mot de passe, puis cliquez sur Connexion. Si
        vous n'avez pas de compte, vous pouvez vous inscrire.
      </p>
      <p>
        5. Pourquoi je ne vois pas certaines pages (Dashboard / Admin) ?
        Certaines pages sont réservées : Page Admin → uniquement accessible aux
        utilisateurs avec le rôle admin Dashboard utilisateur → accessible
        seulement une fois connecté Si vous n’êtes pas connecté ou pas autorisé,
        vous serez redirigé.{" "}
      </p>
      <p>
        {" "}
        6. Comment fonctionne l’espace Admin ? L’espace Admin permet de : gérer
        les utilisateurs gérer les articles voir les statistiques Si l’espace
        Admin est vide, c’est généralement dû à un problème de données ou à un
        reducer qui ne retourne pas le bon state.{" "}
      </p>
      <p>
        {" "}
        7. Pourquoi mes articles ne s’affichent pas ? Vérifiez : que votre
        backend renvoie bien les données que vous appelez correctement l’API
        dans le frontend que votre store Redux met bien à jour l’état (articles){" "}
      </p>
      <p>
        8. Que faire si je vois une erreur Redux, par exemple “undefined type” ?
        Cela signifie que l’action dispatchée n’a pas de type. Vérifiez : que
        vous utilisez bien des actions exportées que vous n’avez pas fait
        d’erreur dans les noms (import login au lieu de import loginUser par
        exemple){" "}
      </p>
      <p>
        9. Est-ce que le Mini-Blog est responsive ? Oui, il est optimisé pour
        fonctionner sur mobile, tablette et desktop.
      </p>
      <p>
        10. Puis-je commenter les articles ? Selon la version du Mini-Blog, les
        commentaires peuvent être activés ou non. Si activés, un formulaire
        apparaît sous chaque article.
      </p>
    </div>
  );
};

export default Help;
