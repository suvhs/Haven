import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import FormField from "../components/FormField";
import { useAuth } from "../context/AuthContext";
import api from "../api";
import "../css/RegisterPage.css";

export default function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm]= useState({ name: "", email: "", password: "" });
  const [fieldErrors, setFieldErrors] =useState({});
  const [error, setError]=useState("");
  const [loading, setLoading]=useState(false);

  const handleChange=(e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    setFieldErrors(fe => ({ ...fe, [e.target.name]: "" }));
    setError("");
  };

  const handleSubmit=async (e) => {
    e.preventDefault();

    const errs = {};
    if (!form.name.trim() || form.name.trim().length < 2)
      errs.name = "Name must be at least 2 characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Please enter a valid email.";
    if (form.password.length < 8)
      errs.password = "Password must be at least 8 characters.";
    if (Object.keys(errs).length) { setFieldErrors(errs); return; }

    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", form);
      login(data);
      navigate("/dashboard");
    } catch (err) {
      const resp = err.response?.data;
      if (resp?.fields) setFieldErrors(resp.fields);
      else setError(resp?.error || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create an account"
      subtitle="Start saving your favourite properties today."
      footerText="Already have an account?"
      footerLink="/login"
      footerLabel="Sign in →"
    >
      <form onSubmit={handleSubmit} noValidate className="register-form">

        {error && (
          <div className="register-form__error">{error}</div>
        )}

        <FormField
          label="Full name"
          id="name"
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Jane Smith"
          autoComplete="name"
          error={fieldErrors.name}
        />

        <FormField
          label="Email address"
          id="email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
          autoComplete="email"
          error={fieldErrors.email}
        />

        <FormField
          label="Password"
          id="password"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="At least 8 characters"
          autoComplete="new-password"
          error={fieldErrors.password}
        />

        <button
          type="submit"
          disabled={loading}
          className={`register-form__btn ${loading ? "register-form__btn--loading" : ""}`}
        >
          {loading ? "Creating account…" : "Create account"}
        </button>

      </form>
    </AuthLayout>
  );
}