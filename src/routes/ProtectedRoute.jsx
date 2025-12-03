import React from "react";
import { useSelector } from "react-redux";
import { Navigate, replace, useLocation, useNavigate } from "react-router-dom";

const ProtectedRoute = ({children}) => {
  const location = useLocation();
  const isAuth = useSelector(state => state.auth.isAuth)

  if (isAuth === false) {
    <Navigate to={'/login'} replace state={{ from: location.pathname }} />;
  }
  return children;
};

export default ProtectedRoute;
