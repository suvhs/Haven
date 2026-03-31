import { Link } from "react-router-dom";
import "../css/AuthLayout.css";

export default function AuthLayout({ children, title, subtitle, footerText, footerLink, footerLabel }) {
  return (
    <div className="auth-grid">

      <div className="auth-left">
        <div className="auth-blob auth-blob--top" />
        <div className="auth-blob auth-blob--bottom" />

        <div className="auth-logo">
          <svg width="26" height="26" viewBox="0 0 22 22" fill="none">
            <path d="M11 2L2 9.5V20h6v-5.5h6V20h6V9.5L11 2Z" fill="#c4622d" />
          </svg>
          <span className="auth-logo__name">Haven</span>
        </div>

        <div className="auth-hero">
          <p className="auth-hero__heading">
            Find the home<br />
            <em>you've been imagining.</em>
          </p>
          <p className="auth-hero__sub">
            Save your favourite properties, compare listings, and move at your own pace.
          </p>
        </div>

        <div className="auth-quote">
          <p className="auth-quote__text">"The best investment is buying property"</p>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-box">
          <h1 className="auth-form-box__title">{title}</h1>
          <p className="auth-form-box__subtitle">{subtitle}</p>

          {children}

          <p className="auth-footer">
            {footerText}{" "}
            <Link to={footerLink} className="auth-footer__link">
              {footerLabel}
            </Link>
          </p>
        </div>
      </div>

    </div>
  );
}