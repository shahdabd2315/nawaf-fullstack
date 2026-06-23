/**
 * API Service Layer
 * Each function maps to one backend endpoint.
 * Keeping API calls here (not in components) makes them easy to test and reuse.
 */

import api from "./api";

// ── AUTH ─────────────────────────────────────────────────────────────────────

export const authService = {
  login: (credentials) => api.post("/auth/login", credentials),
  register: (userData) => api.post("/auth/register", userData),
  getMe: () => api.get("/auth/me"),
};

// ── CUSTOMERS ─────────────────────────────────────────────────────────────────

export const customerService = {
  getAll: (params) => api.get("/customers", { params }),
  getById: (id) => api.get(`/customers/${id}`),
  create: (data) => api.post("/customers", data),
  update: (id, data) => api.put(`/customers/${id}`, data),
  remove: (id) => api.delete(`/customers/${id}`),
};

// ── DRIVERS ───────────────────────────────────────────────────────────────────

export const driverService = {
  getAll: (params) => api.get("/drivers", { params }),
  getById: (id) => api.get(`/drivers/${id}`),
  create: (data) => api.post("/drivers", data),
  update: (id, data) => api.put(`/drivers/${id}`, data),
  remove: (id) => api.delete(`/drivers/${id}`),
};

// ── VEHICLES ──────────────────────────────────────────────────────────────────

export const vehicleService = {
  getAll: (params) => api.get("/vehicles", { params }),
  getById: (id) => api.get(`/vehicles/${id}`),
  create: (data) => api.post("/vehicles", data),
  update: (id, data) => api.put(`/vehicles/${id}`, data),
  remove: (id) => api.delete(`/vehicles/${id}`),
};

// ── SHIPMENTS ─────────────────────────────────────────────────────────────────

export const shipmentService = {
  getAll: (params) => api.get("/shipments", { params }),
  getById: (id) => api.get(`/shipments/${id}`),
  track: (trackingNumber) => api.get(`/shipments/track/${trackingNumber}`),
  create: (data) => api.post("/shipments", data),
  update: (id, data) => api.put(`/shipments/${id}`, data),
  remove: (id) => api.delete(`/shipments/${id}`),
  getStats: () => api.get("/shipments/stats"),
};
