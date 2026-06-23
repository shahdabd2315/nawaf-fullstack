import React, { useState } from "react";
import { AppLayout } from "../components/layout/AppLayout";
import { shipmentService } from "../services/entityServices";
import { SHIPMENT_STATUS, formatDate, formatCurrency, getStatusTimeline } from "../utils/helpers";
import { Button, Badge, Spinner } from "../components/ui";

const TrackingPage = () => {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const handleTrack = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setIsLoading(true); setError(""); setResult(null); setSearched(false);
    try {
      const { data } = await shipmentService.track(query.trim());
      setResult(data.data);
    } catch (err) {
      setError(err.response?.data?.message || "لم يتم العثور على هذه الشحنة");
    } finally {
      setIsLoading(false); setSearched(true);
    }
  };

  const timeline = result ? getStatusTimeline(result.shipmentStatus) : [];
  const statusInfo = result ? (SHIPMENT_STATUS[result.shipmentStatus] || { label: result.shipmentStatus, badge: "gray" }) : null;

  return (
    <AppLayout pageTitle="تتبع الشحنات" breadcrumb="التتبع">

      {/* Search hero */}
      <div style={{ background: "linear-gradient(135deg, var(--navy) 0%, var(--navy-mid) 100%)", borderRadius: "var(--radius-xl)", padding: "3rem 2rem", textAlign: "center", marginBottom: "2rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position:"absolute",inset:0,backgroundImage:"linear-gradient(rgba(245,158,11,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(245,158,11,0.04) 1px,transparent 1px)",backgroundSize:"40px 40px",pointerEvents:"none" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>📍</div>
          <h2 style={{ fontSize: "1.6rem", fontWeight: 800, color: "white", marginBottom: "0.5rem" }}>تتبع شحنتك</h2>
          <p style={{ color: "rgba(255,255,255,0.6)", marginBottom: "2rem", fontSize: "0.95rem" }}>أدخل رقم التتبع للاطلاع على حالة شحنتك الآن</p>

          <form onSubmit={handleTrack} style={{ display: "flex", gap: "0.75rem", maxWidth: 520, margin: "0 auto", justifyContent: "center" }}>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="مثال: NWF-20241015-4821"
              dir="ltr"
              style={{ flex: 1, padding: "0.9rem 1.25rem", borderRadius: "var(--radius-md)", border: "none", fontSize: "1rem", fontFamily: "var(--font-en)", outline: "none", boxShadow: "0 4px 16px rgba(0,0,0,0.15)" }}
            />
            <Button type="submit" variant="primary" isLoading={isLoading}>
              {isLoading ? "" : "🔍 تتبع"}
            </Button>
          </form>
        </div>
      </div>

      {/* Loading */}
      {isLoading && (
        <div style={{ textAlign: "center", padding: "3rem", color: "var(--gray-400)" }}>
          <Spinner size={40} color="var(--amber)" style={{ margin: "0 auto" }} />
          <p style={{ marginTop: "1rem" }}>جاري البحث...</p>
        </div>
      )}

      {/* Error */}
      {!isLoading && searched && error && (
        <div style={{ background: "var(--danger-bg)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: "var(--radius-lg)", padding: "2rem", textAlign: "center" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>🔍</div>
          <p style={{ color: "var(--danger)", fontWeight: 700, fontSize: "1rem" }}>{error}</p>
          <p style={{ color: "var(--gray-500)", fontSize: "0.85rem", marginTop: "0.4rem" }}>تأكد من صحة رقم التتبع وحاول مجدداً</p>
        </div>
      )}

      {/* Result */}
      {result && (
        <div style={{ animation: "fadeUp 0.5s var(--ease) both" }}>

          {/* Header card */}
          <div style={{ background: "var(--surface)", borderRadius: "var(--radius-xl)", border: "1px solid var(--border)", boxShadow: "var(--shadow-lg)", padding: "2rem", marginBottom: "1.5rem" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem" }}>
              <div>
                <div style={{ fontSize: "0.78rem", color: "var(--gray-400)", marginBottom: "0.3rem", fontFamily: "var(--font-en)", letterSpacing: 1 }}>TRACKING NUMBER</div>
                <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--navy)", fontFamily: "var(--font-en)" }}>{result.trackingNumber}</div>
              </div>
              {statusInfo && <Badge type={statusInfo.badge}>{statusInfo.label}</Badge>}
            </div>

            {/* Route */}
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", background: "var(--gray-50)", borderRadius: "var(--radius-lg)", padding: "1.25rem", marginBottom: "1.5rem" }}>
              <div style={{ textAlign: "center", flex: 1 }}>
                <div style={{ fontSize: "0.72rem", color: "var(--gray-400)", marginBottom: "0.3rem" }}>نقطة الإرسال</div>
                <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--navy)" }}>📍 {result.origin}</div>
              </div>
              <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "0.25rem" }}>
                <div style={{ flex: 1, height: 2, background: "var(--gray-200)", borderRadius: 1 }} />
                <span style={{ fontSize: "1.2rem" }}>🚛</span>
                <div style={{ flex: 1, height: 2, background: "var(--gray-200)", borderRadius: 1 }} />
              </div>
              <div style={{ textAlign: "center", flex: 1 }}>
                <div style={{ fontSize: "0.72rem", color: "var(--gray-400)", marginBottom: "0.3rem" }}>نقطة التسليم</div>
                <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--navy)" }}>🏁 {result.destination}</div>
              </div>
            </div>

            {/* Timeline */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0", position: "relative", padding: "0.5rem 0" }}>
              {timeline.map((step, i) => (
                <React.Fragment key={step.key}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem", flex: 1 }}>
                    <div style={{ width: 48, height: 48, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.3rem", background: step.isCompleted || step.isCurrent ? (step.isCompleted ? "var(--success-bg)" : "rgba(245,158,11,0.12)") : "var(--gray-100)", border: `2px solid ${step.isCompleted ? "var(--success)" : step.isCurrent ? "var(--amber)" : "var(--border)"}`, transition: "all 0.3s" }}>
                      {step.icon}
                    </div>
                    <span style={{ fontSize: "0.78rem", fontWeight: step.isCurrent ? 700 : 500, color: step.isCurrent ? "var(--amber-dark)" : step.isCompleted ? "var(--success)" : "var(--gray-400)", textAlign: "center" }}>{step.label}</span>
                  </div>
                  {i < timeline.length - 1 && (
                    <div style={{ flex: 2, height: 2, background: step.isCompleted ? "var(--success)" : "var(--gray-200)", borderRadius: 1, marginBottom: "1.5rem", transition: "background 0.5s" }} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Details grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "1rem" }}>
            {[
              { icon: "👤", label: "العميل",          value: result.customerId?.fullName || "—" },
              { icon: "🧑‍✈️", label: "السائق",        value: result.driverId?.fullName || "—" },
              { icon: "🚛", label: "المركبة",          value: result.vehicleId?.plateNumber || "—" },
              { icon: "📦", label: "نوع البضاعة",     value: result.cargoType || "—" },
              { icon: "⚖️", label: "الوزن",           value: result.weight ? `${Number(result.weight).toLocaleString()} كغ` : "—" },
              { icon: "💰", label: "قيمة الشحنة",     value: formatCurrency(result.price) },
              { icon: "📅", label: "تاريخ الإنشاء",   value: formatDate(result.createdAt) },
              { icon: "🗓️", label: "موعد التسليم",   value: formatDate(result.deliveryDate) },
            ].map((item) => (
              <div key={item.label} style={{ background: "var(--surface)", borderRadius: "var(--radius-md)", border: "1px solid var(--border)", padding: "1.1rem", display: "flex", gap: "0.75rem", alignItems: "flex-start", boxShadow: "var(--shadow-sm)" }}>
                <span style={{ fontSize: "1.2rem" }}>{item.icon}</span>
                <div>
                  <div style={{ fontSize: "0.72rem", color: "var(--gray-400)", marginBottom: "0.25rem" }}>{item.label}</div>
                  <div style={{ fontSize: "0.92rem", fontWeight: 700, color: "var(--navy)" }}>{item.value}</div>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

    </AppLayout>
  );
};

export default TrackingPage;
