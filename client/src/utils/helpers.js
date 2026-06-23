/**
 * Utility Functions
 * Pure helper functions with no side effects.
 * Shared across components for consistent formatting and logic.
 */

/**
 * formatCurrency
 * Formats a number as Saudi Riyals with Arabic locale.
 */
export const formatCurrency = (amount) => {
  if (!amount && amount !== 0) return "—";
  return new Intl.NumberFormat("ar-SA", {
    style: "currency",
    currency: "SAR",
    minimumFractionDigits: 0,
  }).format(amount);
};

/**
 * formatDate
 * Converts a date string to Arabic locale format.
 */
export const formatDate = (dateString) => {
  if (!dateString) return "—";
  return new Intl.DateTimeFormat("ar-SA", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(dateString));
};

/**
 * SHIPMENT_STATUS
 * Maps API status codes to Arabic labels and UI styling classes.
 * Central definition prevents label inconsistencies across components.
 */
export const SHIPMENT_STATUS = {
  pending:    { label: "في الانتظار", badge: "warning" },
  in_transit: { label: "قيد التنفيذ", badge: "info"    },
  delivered:  { label: "تم التسليم",  badge: "success" },
  delayed:    { label: "متأخر",       badge: "danger"  },
  cancelled:  { label: "ملغي",        badge: "gray"    },
};

export const DRIVER_STATUS = {
  available: { label: "متاح",     badge: "success" },
  on_trip:   { label: "في رحلة",  badge: "info"    },
  on_leave:  { label: "إجازة",    badge: "warning" },
};

export const VEHICLE_STATUS = {
  available:   { label: "متاحة",   badge: "success" },
  on_trip:     { label: "في رحلة", badge: "info"    },
  maintenance: { label: "صيانة",   badge: "warning" },
};

export const VEHICLE_TYPE = {
  large_truck:  "شاحنة كبيرة",
  medium_truck: "شاحنة متوسطة",
  small_truck:  "شاحنة صغيرة",
  van:          "فان",
};

/**
 * getInitials
 * Returns the first letter of the first word in a name string.
 * Used for avatar placeholders.
 */
export const getInitials = (name = "") => {
  return name.charAt(0).toUpperCase() || "?";
};

/**
 * getStatusTimeline
 * Returns the ordered steps of a shipment's lifecycle.
 * Used by the tracking page to render a progress timeline.
 */
export const getStatusTimeline = (currentStatus) => {
  const steps = [
    { key: "pending",    label: "تم الاستلام",   icon: "📋" },
    { key: "in_transit", label: "قيد التنفيذ",   icon: "🚛" },
    { key: "delivered",  label: "تم التسليم",    icon: "✅" },
  ];

  const statusOrder = ["pending", "in_transit", "delivered"];
  const currentIndex = statusOrder.indexOf(currentStatus);

  return steps.map((step, index) => ({
    ...step,
    isCompleted: index < currentIndex,
    isCurrent:   index === currentIndex,
    isPending:   index > currentIndex,
  }));
};
