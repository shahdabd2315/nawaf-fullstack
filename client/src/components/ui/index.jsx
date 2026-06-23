/**
 * Shared UI Components
 * Small, reusable building blocks used across pages.
 * Designed to match the original project's visual language.
 */

import React from "react";

/* ── BADGE ──────────────────────────────────────────────────────────────────── */

const badgeStyles = {
  success: { background: "var(--success-bg)", color: "var(--success)" },
  warning: { background: "var(--warning-bg)", color: "var(--amber-dark)" },
  danger:  { background: "var(--danger-bg)",  color: "var(--danger)"    },
  info:    { background: "var(--info-bg)",     color: "var(--info)"      },
  gray:    { background: "var(--gray-100)",    color: "var(--gray-500)"  },
  navy:    { background: "rgba(11,31,58,0.1)", color: "var(--navy)"      },
};

export const Badge = ({ type = "gray", children }) => (
  <span
    style={{
      ...badgeStyles[type],
      display: "inline-flex",
      alignItems: "center",
      padding: "0.25rem 0.75rem",
      borderRadius: "100px",
      fontSize: "0.78rem",
      fontWeight: 600,
      whiteSpace: "nowrap",
    }}
  >
    {children}
  </span>
);

/* ── BUTTON ──────────────────────────────────────────────────────────────────── */

const btnBase = {
  display: "inline-flex",
  alignItems: "center",
  gap: "0.45rem",
  padding: "0.65rem 1.4rem",
  borderRadius: "var(--radius-md)",
  fontSize: "0.9rem",
  fontWeight: 600,
  border: "none",
  cursor: "pointer",
  transition: "all var(--transition)",
  whiteSpace: "nowrap",
};

const btnVariants = {
  primary: {
    background: "linear-gradient(135deg, var(--amber), var(--amber-dark))",
    color: "var(--navy)",
    boxShadow: "var(--shadow-amber)",
  },
  navy: {
    background: "var(--navy)",
    color: "white",
  },
  outline: {
    background: "transparent",
    border: "1.5px solid var(--border)",
    color: "var(--gray-600)",
  },
  danger: {
    background: "var(--danger-bg)",
    color: "var(--danger)",
    border: "1px solid rgba(239,68,68,0.2)",
  },
  ghost: {
    background: "transparent",
    color: "var(--gray-600)",
    border: "none",
  },
};

export const Button = ({
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled = false,
  children,
  onClick,
  type = "button",
  style = {},
}) => {
  const sizeStyle =
    size === "sm"
      ? { padding: "0.4rem 0.9rem", fontSize: "0.82rem" }
      : size === "lg"
      ? { padding: "0.85rem 2rem", fontSize: "1rem" }
      : {};

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      style={{
        ...btnBase,
        ...btnVariants[variant],
        ...sizeStyle,
        ...style,
        opacity: disabled ? 0.6 : 1,
      }}
    >
      {isLoading ? <Spinner size={16} color="currentColor" /> : null}
      {children}
    </button>
  );
};

/* ── SPINNER ─────────────────────────────────────────────────────────────────── */

export const Spinner = ({ size = 24, color = "var(--amber)" }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      border: `2px solid rgba(255,255,255,0.2)`,
      borderTopColor: color,
      animation: "spin 0.8s linear infinite",
      flexShrink: 0,
    }}
  />
);

/* ── PAGE LOADER ─────────────────────────────────────────────────────────────── */

export const PageLoader = () => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "300px",
      gap: "1rem",
      color: "var(--gray-400)",
      flexDirection: "column",
    }}
  >
    <Spinner size={36} color="var(--amber)" />
    <span style={{ fontSize: "0.9rem" }}>جاري التحميل...</span>
  </div>
);

/* ── TOAST NOTIFICATION ───────────────────────────────────────────────────────── */

export const Toast = ({ toast }) => {
  if (!toast) return null;

  const colors = {
    success: "var(--success)",
    error:   "var(--danger)",
    warning: "var(--amber)",
    info:    "var(--info)",
  };

  const icons = {
    success: "✅",
    error:   "❌",
    warning: "⚠️",
    info:    "ℹ️",
  };

  return (
    <div
      style={{
        position: "fixed",
        top: "1.5rem",
        left: "50%",
        transform: "translateX(-50%)",
        background: colors[toast.type] || colors.success,
        color: "white",
        padding: "0.85rem 1.75rem",
        borderRadius: "100px",
        boxShadow: "var(--shadow-lg)",
        fontSize: "0.9rem",
        fontWeight: 600,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        gap: "0.6rem",
        animation: "fadeUp 0.3s var(--ease)",
        whiteSpace: "nowrap",
      }}
    >
      <span>{icons[toast.type] || icons.success}</span>
      <span>{toast.message}</span>
    </div>
  );
};

/* ── MODAL ──────────────────────────────────────────────────────────────────── */

export const Modal = ({ isOpen, onClose, title, children, footer, maxWidth = 540 }) => {
  if (!isOpen) return null;

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(11,31,58,0.5)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 500,
        padding: "1.5rem",
        animation: "fadeIn 0.2s var(--ease)",
      }}
    >
      <div
        style={{
          background: "var(--surface)",
          borderRadius: "var(--radius-xl)",
          boxShadow: "var(--shadow-xl)",
          width: "100%",
          maxWidth,
          maxHeight: "90vh",
          overflowY: "auto",
          animation: "fadeUp 0.25s var(--ease)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "1.5rem 1.75rem",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <h3 style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--navy)" }}>
            {title}
          </h3>
          <button
            onClick={onClose}
            style={{
              width: 32, height: 32,
              borderRadius: "50%",
              border: "1.5px solid var(--border)",
              background: "var(--surface)",
              fontSize: "1rem",
              color: "var(--gray-500)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "all var(--transition)",
            }}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: "1.75rem" }}>{children}</div>

        {/* Footer */}
        {footer && (
          <div
            style={{
              padding: "1.25rem 1.75rem",
              borderTop: "1px solid var(--border)",
              display: "flex",
              gap: "0.75rem",
            }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

/* ── CONFIRM DIALOG ─────────────────────────────────────────────────────────── */

export const ConfirmDialog = ({ isOpen, onClose, onConfirm, title, message, isLoading }) => (
  <Modal
    isOpen={isOpen}
    onClose={onClose}
    title={title || "تأكيد الحذف"}
    maxWidth={400}
    footer={
      <>
        <Button variant="danger" onClick={onConfirm} isLoading={isLoading}>
          نعم، احذف
        </Button>
        <Button variant="outline" onClick={onClose}>
          إلغاء
        </Button>
      </>
    }
  >
    <div style={{ textAlign: "center", padding: "0.5rem 0" }}>
      <div style={{ fontSize: "3.5rem", marginBottom: "1rem" }}>🗑️</div>
      <p style={{ color: "var(--gray-600)", lineHeight: 1.7, fontSize: "0.95rem" }}>
        {message}
      </p>
    </div>
  </Modal>
);

/* ── FORM FIELD ─────────────────────────────────────────────────────────────── */

export const FormField = ({ label, error, children, required }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", marginBottom: "1.1rem" }}>
    {label && (
      <label
        style={{
          fontSize: "0.85rem",
          fontWeight: 600,
          color: "var(--gray-600)",
        }}
      >
        {label} {required && <span style={{ color: "var(--danger)" }}>*</span>}
      </label>
    )}
    {children}
    {error && (
      <span style={{ fontSize: "0.78rem", color: "var(--danger)" }}>{error}</span>
    )}
  </div>
);

export const inputStyle = {
  padding: "0.7rem 1rem",
  border: "1.5px solid var(--border)",
  borderRadius: "var(--radius-md)",
  fontSize: "0.92rem",
  color: "var(--gray-700)",
  background: "var(--surface)",
  outline: "none",
  width: "100%",
  fontFamily: "var(--font-ar)",
  transition: "border-color var(--transition), box-shadow var(--transition)",
};

/* ── EMPTY STATE ────────────────────────────────────────────────────────────── */

export const EmptyState = ({ icon = "📭", title = "لا توجد بيانات", subtitle }) => (
  <div
    style={{
      textAlign: "center",
      padding: "3.5rem 1rem",
      color: "var(--gray-400)",
    }}
  >
    <div style={{ fontSize: "3rem", marginBottom: "0.75rem" }}>{icon}</div>
    <p style={{ fontWeight: 700, color: "var(--gray-500)", fontSize: "1rem", marginBottom: "0.35rem" }}>
      {title}
    </p>
    {subtitle && <p style={{ fontSize: "0.85rem" }}>{subtitle}</p>}
  </div>
);

/* ── PAGINATION ─────────────────────────────────────────────────────────────── */

export const Pagination = ({ pagination, onPageChange }) => {
  if (!pagination || pagination.totalPages <= 1) return null;
  const { currentPage, totalPages, totalCount } = pagination;

  const pageBtn = (page, label) => (
    <button
      key={page}
      onClick={() => onPageChange(page)}
      style={{
        width: 36, height: 36,
        borderRadius: "var(--radius-sm)",
        border: "1.5px solid",
        borderColor: currentPage === page ? "var(--amber)" : "var(--border)",
        background: currentPage === page ? "var(--amber)" : "var(--surface)",
        color: currentPage === page ? "var(--navy)" : "var(--gray-600)",
        fontWeight: currentPage === page ? 700 : 500,
        fontSize: "0.88rem",
        cursor: "pointer",
        fontFamily: "var(--font-en)",
      }}
    >
      {label || page}
    </button>
  );

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "1rem 1.5rem",
        borderTop: "1px solid var(--border)",
        flexWrap: "wrap",
        gap: "0.75rem",
      }}
    >
      <span style={{ fontSize: "0.82rem", color: "var(--gray-400)" }}>
        إجمالي {totalCount} سجل
      </span>
      <div style={{ display: "flex", gap: "0.4rem" }}>
        {pagination.hasPrevPage && pageBtn(currentPage - 1, "‹")}
        {Array.from({ length: totalPages }, (_, i) => i + 1)
          .filter((p) => Math.abs(p - currentPage) <= 2)
          .map((p) => pageBtn(p))}
        {pagination.hasNextPage && pageBtn(currentPage + 1, "›")}
      </div>
    </div>
  );
};

/* ── SEARCH BAR ─────────────────────────────────────────────────────────────── */

export const SearchBar = ({ value, onChange, placeholder = "بحث..." }) => (
  <div style={{ position: "relative", flex: 1, minWidth: 220 }}>
    <span
      style={{
        position: "absolute",
        right: "0.9rem",
        top: "50%",
        transform: "translateY(-50%)",
        color: "var(--gray-400)",
        pointerEvents: "none",
      }}
    >
      🔍
    </span>
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        ...inputStyle,
        paddingRight: "2.5rem",
      }}
    />
  </div>
);

/* ── SECTION CARD ────────────────────────────────────────────────────────────── */

export const SectionCard = ({ title, subtitle, action, children, style = {} }) => (
  <div
    style={{
      background: "var(--surface)",
      borderRadius: "var(--radius-lg)",
      border: "1px solid var(--border)",
      boxShadow: "var(--shadow-md)",
      overflow: "hidden",
      ...style,
    }}
  >
    {(title || action) && (
      <div
        style={{
          padding: "1.2rem 1.5rem",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          {title && (
            <h3 style={{ fontSize: "1rem", fontWeight: 800, color: "var(--navy)" }}>
              {title}
            </h3>
          )}
          {subtitle && (
            <p style={{ fontSize: "0.78rem", color: "var(--gray-400)", marginTop: "0.2rem" }}>
              {subtitle}
            </p>
          )}
        </div>
        {action}
      </div>
    )}
    {children}
  </div>
);

/* ── DATA TABLE ─────────────────────────────────────────────────────────────── */

export const DataTable = ({ columns, data, isLoading, emptyIcon, emptyTitle, emptySubtitle }) => {
  if (isLoading) return <PageLoader />;
  if (!data || data.length === 0) {
    return <EmptyState icon={emptyIcon} title={emptyTitle} subtitle={emptySubtitle} />;
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.88rem" }}>
        <thead>
          <tr style={{ background: "var(--gray-50)", borderBottom: "1.5px solid var(--border)" }}>
            {columns.map((col) => (
              <th
                key={col.key}
                style={{
                  padding: "0.85rem 1.1rem",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color: "var(--gray-500)",
                  textAlign: "right",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  whiteSpace: "nowrap",
                }}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr
              key={row._id || rowIndex}
              style={{
                borderBottom: "1px solid var(--border)",
                transition: "background var(--transition)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "rgba(245,158,11,0.03)")
              }
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  style={{ padding: "0.9rem 1.1rem", color: "var(--gray-700)", verticalAlign: "middle" }}
                >
                  {col.render ? col.render(row[col.key], row) : row[col.key] || "—"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
