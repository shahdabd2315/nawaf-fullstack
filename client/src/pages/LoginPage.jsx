/**
 * LoginPage
 * Split-screen login UI preserved from the original HTML design.
 * Left panel: brand hero with animated stats.
 * Right panel: glassmorphism login card.
 *
 * Designed & Developed by Shahd Abdulrahman & Lynn Zarifa
 */

import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { authService } from "../services/entityServices";
import { Spinner } from "../components/ui";
/* ── ANIMATED COUNTER ─────────────────────────────────────────────────────── */
const AnimatedCounter = ({ target }) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + increment, target);
      setValue(Math.floor(current));
      if (current >= target) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target]);

  return <span>{value.toLocaleString("ar-SA")}</span>;
};

/* ── LOGIN PAGE ───────────────────────────────────────────────────────────── */
const LoginPage = () => {
const [email, setEmail] = useState("test@nawaf.com");
const [password, setPassword] = useState("password123");  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  // Restore remembered email
  useEffect(() => {
    const saved = localStorage.getItem("nawaf_remembered_email");
    if (saved) { setEmail(saved); setRememberMe(true); }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) { setError("يرجى إدخال جميع البيانات"); return; }

    setIsLoading(true);
    setError("");

    try {
      const { data } = await authService.login({ email, password });
      if (rememberMe) {
        localStorage.setItem("nawaf_remembered_email", email);
      } else {
        localStorage.removeItem("nawaf_remembered_email");
      }
      login(data.data);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "بيانات الدخول غير صحيحة");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--navy)" }}>

      {/* ── LEFT HERO PANEL ── */}
      <div
        style={{
          width: "55%",
          background: "linear-gradient(145deg, #071529 0%, #0B1F3A 40%, #0F2D52 70%, #1A3A5C 100%)",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "4rem 5rem",
          overflow: "hidden",
        }}
        className="hero-panel"
      >
        {/* Animated grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(245,158,11,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.04) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            animation: "gridMove 20s linear infinite",
          }}
        />

        {/* Glow orbs */}
        {[
          { top: "10%", right: "10%", size: 300, color: "rgba(245,158,11,0.08)", delay: "0s" },
          { bottom: "20%", left: "15%", size: 200, color: "rgba(59,130,246,0.06)", delay: "3s" },
        ].map((orb, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: orb.size,
              height: orb.size,
              borderRadius: "50%",
              background: orb.color,
              filter: "blur(60px)",
              top: orb.top,
              right: orb.right,
              bottom: orb.bottom,
              left: orb.left,
              animation: `float 6s ease-in-out ${orb.delay} infinite`,
              pointerEvents: "none",
            }}
          />
        ))}

        {/* Content */}
        <div style={{ position: "relative", zIndex: 2 }}>
          {/* Company brand */}
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "3rem", animation: "fadeUp 0.8s var(--ease) both" }}>
            <div style={{ width: 52, height: 52, background: "linear-gradient(135deg, var(--amber), var(--amber-dark))", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.6rem", boxShadow: "0 8px 24px rgba(245,158,11,0.35)" }}>
              🚛
            </div>
            <div>
              <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "white", lineHeight: 1.4 }}>
                شركة النواف للشحن البري
              </div>
              <div style={{ fontSize: "0.72rem", fontWeight: 400, color: "var(--amber)", letterSpacing: "2px", fontFamily: "var(--font-en)", textTransform: "uppercase" }}>
                Al Nawaf Land Shipping
              </div>
            </div>
          </div>

          {/* Headline */}
          <h1 style={{ fontFamily: "var(--font-en)", fontSize: "3.5rem", fontWeight: 800, color: "white", lineHeight: 1.1, marginBottom: "1.5rem", animation: "fadeUp 0.8s var(--ease) 0.1s both" }}>
            Track.<br />
            <span style={{ color: "var(--amber)" }}>Manage.</span><br />
            Deliver.
          </h1>

          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1rem", lineHeight: 1.7, maxWidth: 400, marginBottom: "2.5rem", animation: "fadeUp 0.8s var(--ease) 0.2s both" }}>
            منصة إدارة الشحن البري الأكثر احترافية في المنطقة. تحكم كامل في شحناتك، سائقيك، ومركباتك.
          </p>

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", marginBottom: "2.5rem", animation: "fadeUp 0.8s var(--ease) 0.3s both" }}>
            {[
              { value: 1420, label: "إجمالي الشحنات" },
              { value: 98, label: "نسبة التسليم %" },
              { value: 64, label: "سائق نشط" },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "var(--radius-lg)",
                  padding: "1.2rem",
                  backdropFilter: "blur(10px)",
                  transition: "all var(--transition)",
                }}
              >
                <span style={{ fontFamily: "var(--font-en)", fontSize: "1.8rem", fontWeight: 800, color: "var(--amber)", display: "block", lineHeight: 1 }}>
                  <AnimatedCounter target={stat.value} />
                </span>
                <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.5)", marginTop: "0.3rem", display: "block" }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Features */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem", animation: "fadeUp 0.8s var(--ease) 0.4s both" }}>
            {["تتبع الشحنات في الوقت الفعلي", "إدارة السائقين والمركبات", "تقارير ولوحة تحكم تحليلية"].map((f) => (
              <div key={f} style={{ display: "flex", alignItems: "center", gap: "0.75rem", color: "rgba(255,255,255,0.65)", fontSize: "0.92rem" }}>
                <div style={{ width: 8, height: 8, background: "var(--amber)", borderRadius: "50%", flexShrink: 0, boxShadow: "0 0 8px rgba(245,158,11,0.6)" }} />
                {f}
              </div>
            ))}
          </div>

          {/* Authors credit */}
          <div style={{ marginTop: "3rem", fontSize: "0.75rem", color: "rgba(255,255,255,0.25)", fontFamily: "var(--font-en)" }}>
            Designed &amp; Developed by Shahd Abdulrahman &amp; Lynn Zarifa
          </div>
        </div>
      </div>

      {/* ── RIGHT LOGIN PANEL ── */}
      <div
        style={{
          width: "45%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "2rem",
          background: "#F0F4F8",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 420,
            background: "rgba(255,255,255,0.92)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.6)",
            borderRadius: "var(--radius-xl)",
            boxShadow: "0 24px 64px rgba(11,31,58,0.18), 0 0 0 1px rgba(255,255,255,0.3)",
            padding: "2.5rem",
            animation: "fadeUp 0.6s var(--ease) both",
          }}
        >
          {/* Card header */}
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <div style={{ width: 64, height: 64, background: "linear-gradient(135deg, var(--amber), var(--amber-dark))", borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", margin: "0 auto 1.2rem", boxShadow: "var(--shadow-amber)", animation: "pulse 3s ease-in-out infinite" }}>
              🚛
            </div>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--navy)", marginBottom: "0.4rem" }}>مرحباً بك</h2>
            <p style={{ fontSize: "0.88rem", color: "var(--gray-500)" }}>سجّل دخولك للمتابعة إلى لوحة التحكم</p>
          </div>

          {/* Error */}
          {error && (
            <div style={{ background: "var(--danger-bg)", color: "var(--danger)", padding: "0.75rem 1rem", borderRadius: "var(--radius-md)", fontSize: "0.85rem", marginBottom: "1.2rem", border: "1px solid rgba(239,68,68,0.2)" }}>
              ⚠️ {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>
            {/* Email */}
            <div style={{ marginBottom: "1.1rem" }}>
              <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--gray-600)", marginBottom: "0.4rem" }}>
                البريد الإلكتروني
              </label>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", right: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--gray-400)", pointerEvents: "none" }}>📧</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@email.com"
                  dir="ltr"
                  style={{ width: "100%", padding: "0.85rem 2.8rem 0.85rem 1rem", border: "1.5px solid var(--border)", borderRadius: "var(--radius-md)", fontFamily: "var(--font-ar)", fontSize: "0.9rem", background: "var(--gray-50)", outline: "none", color: "var(--gray-700)" }}
                />
              </div>
            </div>

            {/* Password */}
            <div style={{ marginBottom: "1.1rem" }}>
              <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--gray-600)", marginBottom: "0.4rem" }}>
                كلمة المرور
              </label>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", right: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--gray-400)", pointerEvents: "none" }}>🔒</span>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  style={{ width: "100%", padding: "0.85rem 2.8rem 0.85rem 2.5rem", border: "1.5px solid var(--border)", borderRadius: "var(--radius-md)", fontFamily: "var(--font-ar)", fontSize: "0.9rem", background: "var(--gray-50)", outline: "none", color: "var(--gray-700)" }}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "var(--gray-400)", cursor: "pointer", fontSize: "1rem" }}>
                  {showPassword ? "🙈" : "👁"}
                </button>
              </div>
            </div>

            {/* Options */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
              <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.85rem", color: "var(--gray-600)", cursor: "pointer" }}>
                <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} style={{ accentColor: "var(--amber)" }} />
                تذكرني
              </label>
              <span style={{ fontSize: "0.85rem", color: "var(--amber)", fontWeight: 600, cursor: "pointer" }}>نسيت كلمة المرور؟</span>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              style={{
                width: "100%",
                padding: "0.9rem",
                background: isLoading ? "var(--gray-300)" : "linear-gradient(135deg, var(--navy), var(--navy-mid))",
                color: "white",
                border: "none",
                borderRadius: "var(--radius-md)",
                fontSize: "1rem",
                fontWeight: 700,
                fontFamily: "var(--font-ar)",
                cursor: isLoading ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                boxShadow: "0 8px 24px rgba(11,31,58,0.25)",
                transition: "all var(--transition)",
              }}
            >
              {isLoading ? <><Spinner size={18} color="white" /> جاري الدخول...</> : "تسجيل الدخول"}
            </button>
          </form>

          {/* Register link */}
          <p style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.85rem", color: "var(--gray-500)" }}>
            ليس لديك حساب؟{" "}
            <Link to="/register" style={{ color: "var(--amber)", fontWeight: 700 }}>
              إنشاء حساب جديد
            </Link>
          </p>

          {/* Demo note */}
          <div style={{ marginTop: "1rem", padding: "0.85rem 1rem", background: "rgba(245,158,11,0.06)", border: "1px dashed rgba(245,158,11,0.3)", borderRadius: "var(--radius-md)" }}>
            <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--amber-dark)", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "0.4rem" }}>
              🔑 للتجربة
            </div>
            <div style={{ fontSize: "0.82rem", color: "var(--gray-600)", lineHeight: 1.7 }}>
              سجّل حساباً جديداً أو استخدم بيانات الاختبار<br />
              <span style={{ fontFamily: "var(--font-en)", color: "var(--navy)", fontWeight: 600 }}>test@nawaf.com / password123</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;