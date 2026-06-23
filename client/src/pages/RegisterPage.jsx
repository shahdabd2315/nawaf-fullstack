/**
 * RegisterPage
 * New user registration form.
 * After successful registration the user is automatically logged in.
 */

import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { authService } from "../services/entityServices";
import { Spinner } from "../components/ui";
const RegisterPage = () => {
  const [form, setForm] = useState({ fullName: "", email: "", password: "", confirmPassword: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.password) { setError("يرجى ملء جميع الحقول"); return; }
    if (form.password !== form.confirmPassword) { setError("كلمتا المرور غير متطابقتين"); return; }
    if (form.password.length < 6) { setError("كلمة المرور يجب أن تكون 6 أحرف على الأقل"); return; }

    setIsLoading(true);
    setError("");
    try {
      const { data } = await authService.register({ fullName: form.fullName, email: form.email, password: form.password });
      login(data.data);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "حدث خطأ أثناء إنشاء الحساب");
    } finally {
      setIsLoading(false);
    }
  };

  const inputStyle = { width: "100%", padding: "0.85rem 1rem", border: "1.5px solid var(--border)", borderRadius: "var(--radius-md)", fontFamily: "var(--font-ar)", fontSize: "0.9rem", background: "var(--gray-50)", outline: "none", color: "var(--gray-700)" };
  const labelStyle = { display: "block", fontSize: "0.85rem", fontWeight: 600, color: "var(--gray-600)", marginBottom: "0.4rem" };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(145deg, #071529, #0B1F3A, #1A3A5C)", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
      <div style={{ width: "100%", maxWidth: 440, background: "rgba(255,255,255,0.95)", borderRadius: "var(--radius-xl)", boxShadow: "0 24px 64px rgba(11,31,58,0.3)", padding: "2.5rem", animation: "fadeUp 0.6s var(--ease) both" }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ width: 56, height: 56, background: "linear-gradient(135deg, var(--amber), var(--amber-dark))", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.8rem", margin: "0 auto 1rem", boxShadow: "var(--shadow-amber)" }}>🚛</div>
          <h2 style={{ fontSize: "1.4rem", fontWeight: 800, color: "var(--navy)" }}>إنشاء حساب جديد</h2>
          <p style={{ fontSize: "0.85rem", color: "var(--gray-500)", marginTop: "0.35rem" }}>شركة النواف للشحن البري</p>
        </div>

        {error && (
          <div style={{ background: "var(--danger-bg)", color: "var(--danger)", padding: "0.75rem 1rem", borderRadius: "var(--radius-md)", fontSize: "0.85rem", marginBottom: "1.2rem" }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>الاسم الكامل *</label>
            <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="الاسم الكامل" style={inputStyle} />
          </div>
          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>البريد الإلكتروني *</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="example@email.com" dir="ltr" style={inputStyle} />
          </div>
          <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>كلمة المرور *</label>
            <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="6 أحرف على الأقل" style={inputStyle} />
          </div>
          <div style={{ marginBottom: "1.5rem" }}>
            <label style={labelStyle}>تأكيد كلمة المرور *</label>
            <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} placeholder="أعد إدخال كلمة المرور" style={inputStyle} />
          </div>
          <button type="submit" disabled={isLoading} style={{ width: "100%", padding: "0.9rem", background: isLoading ? "var(--gray-300)" : "linear-gradient(135deg, var(--navy), var(--navy-mid))", color: "white", border: "none", borderRadius: "var(--radius-md)", fontSize: "1rem", fontWeight: 700, fontFamily: "var(--font-ar)", cursor: isLoading ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
            {isLoading ? <><Spinner size={18} color="white" /> جاري الإنشاء...</> : "إنشاء الحساب"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.85rem", color: "var(--gray-500)" }}>
          لديك حساب بالفعل؟{" "}
          <Link to="/login" style={{ color: "var(--amber)", fontWeight: 700 }}>تسجيل الدخول</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
