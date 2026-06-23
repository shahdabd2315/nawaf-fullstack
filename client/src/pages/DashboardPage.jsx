/**
 * DashboardPage
 * Main overview screen with KPI cards, charts, recent shipments, and activity feed.
 * Data is fetched from the backend stats endpoint.
 *
 * Designed & Developed by Shahd Abdulrahman & Lynn Zarifa
 */

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AppLayout } from "../components/layout/AppLayout";
import { shipmentService } from "../services/entityServices";
import { formatCurrency } from "../utils/helpers";
import { PageLoader, SectionCard } from "../components/ui";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";

/* ── KPI CARD ─────────────────────────────────────────────────────────────── */
const KpiCard = ({ icon, label, value, trend, color, delay = 0 }) => (
  <div
    style={{
      background: "var(--surface)",
      borderRadius: "var(--radius-lg)",
      padding: "1.4rem 1.5rem",
      border: "1px solid var(--border)",
      boxShadow: "var(--shadow-md)",
      position: "relative",
      overflow: "hidden",
      animation: `fadeUp 0.5s var(--ease) ${delay}s both`,
      transition: "box-shadow var(--transition), transform var(--transition)",
      cursor: "default",
    }}
    onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "var(--shadow-lg)"; }}
    onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "var(--shadow-md)"; }}
  >
    {/* Background glow */}
    <div style={{ position: "absolute", top: -30, left: -30, width: 100, height: 100, borderRadius: "50%", background: color, opacity: 0.07, pointerEvents: "none" }} />

    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "1rem" }}>
      <div style={{ width: 48, height: 48, borderRadius: "var(--radius-md)", background: color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem" }}>
        {icon}
      </div>
      {trend !== undefined && (
        <span style={{ fontSize: "0.75rem", fontWeight: 700, padding: "0.2rem 0.5rem", borderRadius: "100px", background: "var(--success-bg)", color: "var(--success)" }}>
          ↑ {trend}
        </span>
      )}
    </div>
    <div style={{ fontFamily: "var(--font-en)", fontSize: "2rem", fontWeight: 800, color: "var(--navy)", lineHeight: 1, marginBottom: "0.35rem" }}>
      {value}
    </div>
    <div style={{ fontSize: "0.85rem", color: "var(--gray-500)" }}>{label}</div>
    <div style={{ height: 3, background: "var(--gray-100)", borderRadius: 2, marginTop: "0.8rem" }}>
      <div style={{ height: "100%", width: "70%", background: color, borderRadius: 2, transition: "width 1.5s var(--ease)" }} />
    </div>
  </div>
);

/* ── MONTHLY CHART DATA (demo — replace with real API if needed) ─────────── */
const MONTHLY_DATA = [
  { month: "يناير", shipments: 45 }, { month: "فبراير", shipments: 62 },
  { month: "مارس", shipments: 48 },  { month: "أبريل", shipments: 75 },
  { month: "مايو", shipments: 88 },  { month: "يونيو", shipments: 72 },
  { month: "يوليو", shipments: 95 }, { month: "أغسطس", shipments: 110 },
  { month: "سبتمبر", shipments: 82 },{ month: "أكتوبر", shipments: 105 },
  { month: "نوفمبر", shipments: 98 },{ month: "ديسمبر", shipments: 120 },
];

const STATUS_COLORS = { pending: "#F59E0B", in_transit: "#3B82F6", delivered: "#10B981", delayed: "#EF4444" };
const STATUS_LABELS = { pending: "في الانتظار", in_transit: "قيد التنفيذ", delivered: "تم التسليم", delayed: "متأخر" };

const QUICK_ACTIONS = [
  { icon: "📦", label: "شحنة جديدة", path: "/shipments" },
  { icon: "👤", label: "عميل جديد",  path: "/customers" },
  { icon: "📍", label: "تتبع شحنة",  path: "/tracking" },
  { icon: "🧑‍✈️", label: "إضافة سائق", path: "/drivers" },
];

const ACTIVITY_FEED = [
  { dot: "#10B981", text: "تم تسليم الشحنة NWF-20241015-4821 بنجاح", time: "منذ 10 دقائق" },
  { dot: "#3B82F6", text: "تم إسناد شحنة جديدة إلى السائق محمد العتيبي", time: "منذ 25 دقيقة" },
  { dot: "#F59E0B", text: "تم تسجيل عميل جديد في النظام", time: "منذ ساعة" },
  { dot: "#EF4444", text: "شحنة متأخرة عن موعد التسليم المحدد", time: "منذ ساعتين" },
  { dot: "#8B5CF6", text: "تم إضافة مركبة جديدة للأسطول", time: "منذ 3 ساعات" },
];

/* ── DASHBOARD PAGE ───────────────────────────────────────────────────────── */
const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const { data } = await shipmentService.getStats();
        setStats(data.data);
      } catch {
        // Use zero-state if API fails
        setStats({ totalShipments: 0, pendingShipments: 0, inTransitShipments: 0, deliveredShipments: 0, delayedShipments: 0, totalCustomers: 0, totalDrivers: 0, totalVehicles: 0, totalRevenue: 0 });
      } finally {
        setIsLoading(false);
      }
    };
    loadStats();
  }, []);

  if (isLoading) return <AppLayout pageTitle="لوحة التحكم" breadcrumb="الرئيسية"><PageLoader /></AppLayout>;

  const pieData = stats ? [
    { name: STATUS_LABELS.pending,    value: stats.pendingShipments,    color: STATUS_COLORS.pending    },
    { name: STATUS_LABELS.in_transit, value: stats.inTransitShipments,  color: STATUS_COLORS.in_transit },
    { name: STATUS_LABELS.delivered,  value: stats.deliveredShipments,  color: STATUS_COLORS.delivered  },
    { name: STATUS_LABELS.delayed,    value: stats.delayedShipments,    color: STATUS_COLORS.delayed    },
  ].filter((d) => d.value > 0) : [];

  return (
    <AppLayout pageTitle="لوحة التحكم" breadcrumb="الرئيسية">

      {/* ── KPI GRID ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.25rem", marginBottom: "1.75rem" }}>
        <KpiCard icon="📦" label="إجمالي الشحنات"  value={stats?.totalShipments  || 0} trend="+12%" color="var(--navy)"    delay={0}    />
        <KpiCard icon="🔄" label="شحنات نشطة"      value={stats?.inTransitShipments || 0} trend="+5%"  color="var(--amber)"   delay={0.07} />
        <KpiCard icon="✅" label="تم التسليم"       value={stats?.deliveredShipments || 0} trend="+18%" color="var(--success)" delay={0.14} />
        <KpiCard icon="👥" label="العملاء المسجلون" value={stats?.totalCustomers  || 0} color="var(--info)"    delay={0.21} />
        <KpiCard icon="🧑‍✈️" label="السائقون"        value={stats?.totalDrivers    || 0} color="#8B5CF6"       delay={0.28} />
        <KpiCard icon="💰" label="الإيرادات الكلية" value={formatCurrency(stats?.totalRevenue || 0)} trend="+23%" color="var(--amber-dark)" delay={0.35} />
      </div>

      {/* ── CHARTS ROW ── */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "1.25rem", marginBottom: "1.75rem" }}>

        {/* Bar chart */}
        <SectionCard
          title="الشحنات الشهرية"
          subtitle="توزيع الشحنات خلال العام الحالي"
          action={
            <select style={{ border: "1.5px solid var(--border)", borderRadius: "var(--radius-sm)", padding: "0.35rem 0.6rem", fontSize: "0.82rem", background: "var(--surface)", color: "var(--gray-600)", fontFamily: "var(--font-ar)" }}>
              <option>2024</option><option>2023</option>
            </select>
          }
        >
          <div style={{ padding: "1.25rem" }}>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={MONTHLY_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "var(--gray-400)", fontFamily: "var(--font-ar)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "var(--gray-400)" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid var(--border)", fontFamily: "var(--font-ar)", fontSize: "0.82rem" }} />
                <Bar dataKey="shipments" name="الشحنات" fill="var(--amber)" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        {/* Pie chart */}
        <SectionCard title="حالة الشحنات" subtitle="التوزيع الحالي">
          <div style={{ padding: "1rem" }}>
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" paddingAngle={3}>
                    {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 10, fontFamily: "var(--font-ar)", fontSize: "0.82rem" }} />
                  <Legend iconType="circle" iconSize={8} formatter={(val) => <span style={{ fontSize: "0.78rem", color: "var(--gray-600)" }}>{val}</span>} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ textAlign: "center", padding: "2rem", color: "var(--gray-400)", fontSize: "0.88rem" }}>
                📊 لا توجد بيانات بعد
              </div>
            )}
          </div>
        </SectionCard>

      </div>

      {/* ── BOTTOM ROW ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>

        {/* Quick actions */}
        <SectionCard title="إجراءات سريعة">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", padding: "1.25rem" }}>
            {QUICK_ACTIONS.map((a) => (
              <Link
                key={a.path}
                to={a.path}
                style={{
                  display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem",
                  padding: "1rem", borderRadius: "var(--radius-md)", border: "1.5px solid var(--border)",
                  background: "var(--gray-50)", textDecoration: "none", color: "var(--gray-600)",
                  transition: "all var(--transition)", fontSize: "0.82rem", fontWeight: 600,
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--amber)"; e.currentTarget.style.background = "rgba(245,158,11,0.05)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.background = "var(--gray-50)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <span style={{ fontSize: "1.5rem" }}>{a.icon}</span>
                {a.label}
              </Link>
            ))}
          </div>
        </SectionCard>

        {/* Activity feed */}
        <SectionCard title="آخر الأنشطة">
          <div style={{ padding: "0.5rem 1.5rem" }}>
            {ACTIVITY_FEED.map((a, i) => (
              <div key={i} style={{ display: "flex", gap: "0.9rem", padding: "0.85rem 0", borderBottom: i < ACTIVITY_FEED.length - 1 ? "1px solid var(--border)" : "none" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 4 }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: a.dot, flexShrink: 0 }} />
                  {i < ACTIVITY_FEED.length - 1 && <div style={{ width: 2, flex: 1, background: "var(--border)", minHeight: 20, marginTop: 3 }} />}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "0.84rem", color: "var(--gray-700)", lineHeight: 1.5 }}>{a.text}</div>
                  <div style={{ fontSize: "0.75rem", color: "var(--gray-400)", marginTop: "0.2rem" }}>{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

      </div>

      {/* Footer */}
      <div style={{ marginTop: "2rem", textAlign: "center", fontSize: "0.78rem", color: "var(--gray-400)", padding: "1rem", borderTop: "1px solid var(--border)" }}>
        Designed &amp; Developed by <strong style={{ color: "var(--amber-dark)" }}>Shahd Abdulrahman &amp; Lynn Zarifa</strong> — شركة النواف للشحن البري © 2024
      </div>

    </AppLayout>
  );
};

export default DashboardPage;
