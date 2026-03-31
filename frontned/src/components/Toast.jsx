import { useState, useEffect } from "react";
import "../css/Toast.css";

let _setToast = null;

export function showToast(message, type = "success") {
  if (_setToast) _setToast({ message, type, id: Date.now() });
}

export function ToastContainer() {
  const [toast, setToast] = useState(null);
  _setToast = setToast;

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  if (!toast) return null;

  const isSuccess = toast.type === "success";

  return (
    <div className={`toast ${isSuccess ? "toast--success" : "toast--error"}`}>
      <span className="toast__icon">{isSuccess ? "✓" : "✕"}</span>
      <span className="toast__message">{toast.message}</span>
    </div>
  );
}