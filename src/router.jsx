import React, { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Home } from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Layout from "./Layout";
import NotFound from "./Pages/NotFound";
import Articles from "./Pages/Articles";
import Article from "./Pages/Article";
import ArticleComments from "./Pages/ArticleComments";
import Login from "./Pages/Login";
import ProtectedRoute from "./routes/ProtectedRoute";
import Admin from "./Pages/Admin";
import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "./features/auth/authSlice";
import EditorPage from "./Pages/Editor";
import Help from "./Pages/Help";
import { ProfileInfo } from "./Pages/ProfileInfo";
import ProfilePosts from "./Pages/ProfilePosts";
import ProfileLayout from "./Pages/ProfileLayout";

const AppRoutes = () => {
  const isAuth = useSelector((state) => state.auth.isAuth);
  const dispatch = useDispatch();
  const userRole = useSelector((state) => state.auth.userRole);

  function handleLogin(email) {
    dispatch(login({ email, role: "admin" }));
  }

  function handleLogout() {
    dispatch(logout());
  }

  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="help" element={<Help />} />
          <Route path="login" element={<Login onLogin={handleLogin} />} />

          {/* Articles Routes */}
          <Route path="articles" element={<Articles />}>
            <Route index element={<p>Sélectionnez un article</p>} />
            <Route path=":id" element={<Article />} />
            <Route path=":id/comments" element={<ArticleComments />} />
            <Route
              path="*"
              element={<p>Section Articles : page introuvable.</p>}
            />
          </Route>

          <Route
            path="editor"
            element={
              userRole === "editor" || userRole === "admin" ? (
                <EditorPage />
              ) : (
                <Navigate to="/" replace message="Accès refusé" />
              )
            }
          />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path="/admin">
          <Route
            index
            element={
              <ProtectedRoute isAuth={isAuth}>
                <Admin onLogout={handleLogout} />
              </ProtectedRoute>
            }
          />
          
        </Route>
        <Route path="/profile" element={<ProfileLayout />} >
          <Route index element={<p>Choisissez une section</p>} />
          <Route path="info" element={<ProfileInfo />} />
          <Route path="posts" element={<ProfilePosts />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

export default AppRoutes;
