import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import FormField from "../components/FormField";
import { useAuth } from "../context/AuthContext";
import api from "../api";
import "../css/LoginPage.css";

export default function LoginPage() {
  const { login }=useAuth();
  const navigate=useNavigate();
   const [form, setForm]=useState({ email: "", password: "" });
  const [error, setError]=useState("");
  const [loading, setLoading]=useState(false);

  const handleChange=(e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit=async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", form);
      login(data);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.error || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your buyer portal."
      footerText="Don't have an account?"
      footerLink="/register"
      footerLabel="Create one →"
    >
      <form onSubmit={handleSubmit} noValidate className="login-form">

        {error && (
          <div className="login-form__error">{error}</div>
        )}

        <FormField
          label="Email address"
          id="email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
          autoComplete="email"
        />

        <FormField
          label="Password"
          id="password"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="••••••••"
          autoComplete="current-password"
        />

        <button
          type="submit"
          disabled={loading}
          className={`login-form__btn ${loading ? "login-form__btn--loading" : ""}`}
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>

      </form>
    </AuthLayout>
  );
}