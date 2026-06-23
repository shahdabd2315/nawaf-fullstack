/**
 * ProtectedRoute
 * Wraps routes that require authentication.
 * If the user is not logged in, redirects to /login.
 * Shows a loading screen while the auth state is being restored from localStorage.
 */

import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Spinner } from "../ui";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  // While checking localStorage / validating token, show a centered spinner
  if (isLoading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--navy)",
        }}
      >
        <Spinner size={40} color="var(--amber)" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
