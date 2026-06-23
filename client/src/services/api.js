/**
 * API Service
 * Centralized Axios instance for all HTTP requests to the backend.
 * Intercepts responses to handle token expiry globally.
 */

import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Response interceptor: handle token expiry (401) globally.
 * If any request gets a 401, clear the stored token.
 * The ProtectedRoute component will then redirect to login.
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("nawaf_token");
      delete api.defaults.headers.common["Authorization"];
    }
    return Promise.reject(error);
  }
);

export default api;
