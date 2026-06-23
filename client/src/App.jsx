/**
 * App.jsx — Root component
 * Sets up React Router, AuthProvider, and all page routes.
 * Protected routes redirect to /login if the user is not authenticated.
 *
 * Designed & Developed by Shahd Abdulrahman & Lynn Zarifa
 */

import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/auth/ProtectedRoute";

// Pages
import LoginPage    from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage  from "./pages/DashboardPage";
import ShipmentsPage  from "./pages/ShipmentsPage";
import CustomersPage  from "./pages/CustomersPage";
import DriversPage    from "./pages/DriversPage";
import VehiclesPage   from "./pages/VehiclesPage";
import TrackingPage   from "./pages/TrackingPage";

// Global styles
import "./styles/global.css";

const App = () => {
  // Restore saved theme preference on first load
  useEffect(() => {
    const theme = localStorage.getItem("nawaf-theme");
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public routes */}
          <Route path="/login"    element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected routes — require login */}
          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/shipments" element={<ProtectedRoute><ShipmentsPage /></ProtectedRoute>} />
          <Route path="/customers" element={<ProtectedRoute><CustomersPage /></ProtectedRoute>} />
          <Route path="/drivers"   element={<ProtectedRoute><DriversPage /></ProtectedRoute>} />
          <Route path="/vehicles"  element={<ProtectedRoute><VehiclesPage /></ProtectedRoute>} />
          <Route path="/tracking"  element={<ProtectedRoute><TrackingPage /></ProtectedRoute>} />

          {/* Default redirect */}
          <Route path="/"  element={<Navigate to="/dashboard" replace />} />
          <Route path="*"  element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
