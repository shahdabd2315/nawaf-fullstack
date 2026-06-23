/**
 * Layout Components: Sidebar + Topbar
 * The main navigation shell preserved from the original design.
 * Uses React Router's NavLink for active state detection.
 */

import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const NAV_ITEMS = [
  { path: "/dashboard",  label: "لوحة التحكم", icon: "📊", section: "main"  },
  { path: "/shipments",  label: "الشحنات",      icon: "📦", section: "mgmt"  },
  { path: "/customers",  label: "العملاء",      icon: "👥", section: "mgmt"  },
  { path: "/drivers",    label: "السائقون",     icon: "🧑‍✈️", section: "mgmt" },
  { path: "/vehicles",   label: "المركبات",     icon: "🚚", section: "mgmt"  },
  { path: "/tracking",   label: "تتبع الشحنات", icon: "📍", section: "svcs"  },
];

/* ── SIDEBAR ──────────────────────────────────────────────────────────────── */

export const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const sidebarStyle = {
    width: "var(--sidebar-w)",
    background: "var(--navy)",
    minHeight: "100vh",
    position: "fixed",
    top: 0,
    right: 0,
    display: "flex",
    flexDirection: "column",
    zIndex: 200,
    transition: "transform var(--transition)",
    boxShadow: "-4px 0 24px rgba(0,0,0,0.15)",
    transform: isOpen ? "translateX(0)" : undefined,
  };

  return (
    <aside style={sidebarStyle} id="sidebar">
      {/* Brand */}
      <div
        style={{
          padding: "1.5rem 1.4rem",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          display: "flex",
          alignItems: "center",
          gap: "0.85rem",
        }}
      >
        <div
          style={{
            width: 42, height: 42,
            background: "linear-gradient(135deg, var(--amber), var(--amber-dark))",
            borderRadius: 11,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.3rem",
            boxShadow: "0 4px 12px rgba(245,158,11,0.3)",
            flexShrink: 0,
          }}
        >
          🚛
        </div>
        <div>
          <div style={{ fontSize: "0.9rem", fontWeight: 800, color: "white", lineHeight: 1.3 }}>
            النواف للشحن
          </div>
          <div style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-en)", letterSpacing: 1 }}>
            AL NAWAF LOGISTICS
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, padding: "1.2rem 0.75rem", display: "flex", flexDirection: "column", gap: "0.15rem", overflowY: "auto" }}>
        <SectionLabel>الرئيسية</SectionLabel>
        {NAV_ITEMS.filter((i) => i.section === "main").map((item) => (
          <SidebarLink key={item.path} {...item} onClick={onClose} />
        ))}

        <SectionLabel>الإدارة</SectionLabel>
        {NAV_ITEMS.filter((i) => i.section === "mgmt").map((item) => (
          <SidebarLink key={item.path} {...item} onClick={onClose} />
        ))}

        <SectionLabel>الخدمات</SectionLabel>
        {NAV_ITEMS.filter((i) => i.section === "svcs").map((item) => (
          <SidebarLink key={item.path} {...item} onClick={onClose} />
        ))}
      </nav>

      {/* User footer */}
      <div style={{ padding: "1rem 0.75rem", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            padding: "0.75rem",
            borderRadius: "var(--radius-md)",
            cursor: "pointer",
          }}
        >
          <div
            style={{
              width: 36, height: 36,
              background: "linear-gradient(135deg, var(--amber), var(--amber-dark))",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.9rem",
              fontWeight: 800,
              color: "var(--navy)",
              flexShrink: 0,
            }}
          >
            {user?.fullName?.charAt(0) || "م"}
          </div>
          <div style={{ flex: 1, overflow: "hidden" }}>
            <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "white", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {user?.fullName || "مدير النظام"}
            </div>
            <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.4)" }}>
              {user?.role === "admin" ? "مشرف النظام" : "موظف"}
            </div>
          </div>
          <button
            onClick={handleLogout}
            title="تسجيل الخروج"
            style={{
              background: "none",
              border: "none",
              color: "rgba(255,255,255,0.4)",
              fontSize: "1rem",
              cursor: "pointer",
              padding: "0.25rem",
            }}
          >
            🚪
          </button>
        </div>
      </div>
    </aside>
  );
};

const SectionLabel = ({ children }) => (
  <div
    style={{
      fontSize: "0.65rem",
      fontWeight: 700,
      color: "rgba(255,255,255,0.25)",
      textTransform: "uppercase",
      letterSpacing: "1.5px",
      padding: "0.8rem 0.75rem 0.3rem",
    }}
  >
    {children}
  </div>
);

const SidebarLink = ({ path, label, icon, onClick }) => (
  <NavLink
    to={path}
    onClick={onClick}
    style={({ isActive }) => ({
      display: "flex",
      alignItems: "center",
      gap: "0.75rem",
      padding: "0.72rem 0.9rem",
      borderRadius: "var(--radius-md)",
      color: isActive ? "var(--amber)" : "rgba(255,255,255,0.55)",
      fontSize: "0.9rem",
      fontWeight: isActive ? 700 : 500,
      background: isActive
        ? "linear-gradient(135deg, rgba(245,158,11,0.15), rgba(245,158,11,0.08))"
        : "transparent",
      textDecoration: "none",
      transition: "all var(--transition)",
      position: "relative",
    })}
  >
    {({ isActive }) => (
      <>
        {isActive && (
          <span
            style={{
              position: "absolute",
              right: 0,
              top: "20%",
              bottom: "20%",
              width: 3,
              background: "var(--amber)",
              borderRadius: "2px 0 0 2px",
            }}
          />
        )}
        <span style={{ fontSize: "1.15rem", width: 22, textAlign: "center" }}>{icon}</span>
        {label}
      </>
    )}
  </NavLink>
);

/* ── TOPBAR ───────────────────────────────────────────────────────────────── */

export const Topbar = ({ pageTitle, breadcrumb, onMenuToggle }) => {
  const { user } = useAuth();
  const [isDark, setIsDark] = useState(
    () => document.documentElement.getAttribute("data-theme") === "dark"
  );

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("nawaf-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("nawaf-theme", "light");
    }
  };

  return (
    <header
      style={{
        height: "var(--topbar-h)",
        background: "var(--surface)",
        borderBottom: "1px solid var(--border)",
        position: "fixed",
        top: 0,
        right: "var(--sidebar-w)",
        left: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 1.75rem",
        zIndex: 100,
        boxShadow: "var(--shadow-sm)",
      }}
    >
      {/* Left: menu + title */}
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <button
          onClick={onMenuToggle}
          style={{
            display: "none",
            width: 40, height: 40,
            borderRadius: "var(--radius-sm)",
            border: "1.5px solid var(--border)",
            background: "var(--surface)",
            fontSize: "1.2rem",
            color: "var(--gray-600)",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
          className="menu-toggle-btn"
        >
          ☰
        </button>
        <div>
          <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--navy)", lineHeight: 1 }}>
            {pageTitle}
          </div>
          {breadcrumb && (
            <div style={{ fontSize: "0.75rem", color: "var(--gray-400)", marginTop: "0.15rem" }}>
              النواف ›{" "}
              <span style={{ color: "var(--amber)", fontWeight: 600 }}>{breadcrumb}</span>
            </div>
          )}
        </div>
      </div>

      {/* Right: search + actions */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          title="تبديل الوضع"
          style={{
            width: 40, height: 40,
            borderRadius: "50%",
            border: "1.5px solid var(--border)",
            background: "var(--surface)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            fontSize: "1rem",
            transition: "all var(--transition)",
          }}
        >
          {isDark ? "☀️" : "🌙"}
        </button>

        {/* Profile chip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.6rem",
            padding: "0.35rem 0.9rem 0.35rem 0.4rem",
            background: "var(--gray-50)",
            border: "1.5px solid var(--border)",
            borderRadius: "100px",
            cursor: "pointer",
          }}
        >
          <div
            style={{
              width: 30, height: 30,
              background: "linear-gradient(135deg, var(--amber), var(--amber-dark))",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.78rem",
              fontWeight: 800,
              color: "var(--navy)",
            }}
          >
            {user?.fullName?.charAt(0) || "م"}
          </div>
          <span style={{ fontSize: "0.83rem", fontWeight: 600, color: "var(--gray-700)" }}>
            {user?.fullName || "مدير النظام"}
          </span>
        </div>
      </div>
    </header>
  );
};

/* ── APP LAYOUT WRAPPER ───────────────────────────────────────────────────── */

export const AppLayout = ({ children, pageTitle, breadcrumb }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar overlay for mobile */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            zIndex: 199,
          }}
        />
      )}

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div style={{ flex: 1 }}>
        <Topbar
          pageTitle={pageTitle}
          breadcrumb={breadcrumb}
          onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
        />

        <main
          style={{
            marginRight: "var(--sidebar-w)",
            marginTop: "var(--topbar-h)",
            padding: "1.75rem",
            minHeight: `calc(100vh - var(--topbar-h))`,
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
};
