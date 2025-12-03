# 📝 Mini-Blog – React Router + Redux

Un mini-blog conçu comme exercice pédagogique pour apprendre **React Router**, **Redux**, les routes protégées, la gestion d’état global, la navigation dynamique et la structuration d’un mini-projet complet.

---

## 🎯 Objectif Pédagogique

Ce mini-projet a pour but de t’apprendre :

- À utiliser **React Router** (Routes, Link, Navigate, useNavigate, useLocation, Outlet…)
- À mettre en place une **authentification simple**
- À gérer un état global avec **Redux**
- À protéger des pages (Admin) selon l’état `isAuth`
- À structurer un projet React complet avec plusieurs composants/pages
- À organiser ton code et tes styles en fichiers séparés

---

## 📌 Fonctionnalités

- 🔐 Login / Logout
- 🔒 Espace Admin protégé
- 👤 Page Profil + sous-pages (Info & Posts)
- ❌ Page 404 personnalisée
- 📞 Page Contact avec formulaire
- ❓ Page FAQ / Help
- 🏠 Navigation principale
- 🎨 Styles propres séparés dans `styles/`

---

## 🧱 Pages du Mini-Blog

### 🏠 Home
Page d’accueil simple expliquant le projet.

### ℹ️ About
Explique l’objectif pédagogique du projet.

### 🔐 Login
Formulaire de connexion utilisant Redux + navigation conditionnelle.

### 📞 Contact
Saisie d’un message puis redirection.

### 🛑 404 Not Found
Page affichée si l’URL n’existe pas.

### 🧑‍💼 Admin Dashboard (protégé)
Accessible uniquement si `isAuth === true`.

### 👤 Profile Layout
Avec 2 sous-pages :
- **Info** : infos complètes de l’utilisateur
- **Posts** : liste d’articles mock

### ❓ Help (FAQ)
Répond aux questions fréquentes du mini-blog.

---

## 🛠️ Technologies utilisées

- **React.js**
- **React Router DOM**
- **Redux + React-Redux**
- **JavaScript (ES6+)**
- **CSS3**
- **Vite ou Create React App** selon ton setup

---

## 📦 Installation

```bash
npm install
npm run dev
