/**
 * AuthContext
 * Provides authentication state (user, token) to the entire React tree.
 * This is the single source of truth for "is the user logged in?".
 *
 * On initial load, we attempt to restore the session from localStorage,
 * so the user doesn't get logged out on every page refresh.
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true); // true while we check localStorage

  /**
   * On mount: check if a token exists in localStorage and validate it.
   * This restores the session after a browser refresh.
   */
  useEffect(() => {
    const restoreSession = async () => {
      const storedToken = localStorage.getItem("nawaf_token");
      if (!storedToken) {
        setIsLoading(false);
        return;
      }

      try {
        // Set the token on the Axios instance before making the request
        api.defaults.headers.common["Authorization"] = `Bearer ${storedToken}`;
        const { data } = await api.get("/auth/me");
        setUser(data.data);
      } catch {
        // Token is invalid or expired — clean up
        localStorage.removeItem("nawaf_token");
        delete api.defaults.headers.common["Authorization"];
      } finally {
        setIsLoading(false);
      }
    };

    restoreSession();
  }, []);

  /**
   * login
   * Stores the token and user data after a successful API login.
   */
  const login = useCallback((userData) => {
    const { token, ...userWithoutToken } = userData;
    localStorage.setItem("nawaf_token", token);
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    setUser(userWithoutToken);
  }, []);

  /**
   * logout
   * Clears all session data from state and localStorage.
   */
  const logout = useCallback(() => {
    localStorage.removeItem("nawaf_token");
    delete api.defaults.headers.common["Authorization"];
    setUser(null);
  }, []);

  const value = { user, isLoading, login, logout, isAuthenticated: !!user };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * useAuth
 * Convenience hook for consuming auth context in any component.
 * Throws if used outside of AuthProvider — catches developer mistakes early.
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return context;
};
