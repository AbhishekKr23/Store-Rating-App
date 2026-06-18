import React from "react";
import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const ProtectedRoute = ({ children, role }) => {
  const { user } = useContext(AuthContext);

  const storedRole = user ? user.role : localStorage.getItem("role");
  const token = user ? user.token : localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (role && storedRole !== role) {
    // redirect to user's dashboard if role mismatch
    if (storedRole === "ADMIN") return <Navigate to="/admin" replace />;
    if (storedRole === "USER") return <Navigate to="/user" replace />;
    if (storedRole === "OWNER") return <Navigate to="/owner" replace />;
  }

  return children;
};

export default ProtectedRoute;
