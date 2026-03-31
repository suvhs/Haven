import "../css/FormField.css";

export default function FormField({ label, id, error, ...inputProps }) {
  return (
    <div className="field">
      <label htmlFor={id} className="field__label">
        {label}
      </label>
      <input
        id={id}
        {...inputProps}
        className={`field__input ${error ? "field__input--error" : ""}`}
        onFocus={e => { e.target.style.borderColor = error ? "#d9534f" : "#c4622d"; }}
        onBlur={e => { e.target.style.borderColor = error ? "#d9534f" : "#ddd"; }}
      />
      {error && (
        <p className="field__error">{error}</p>
      )}
    </div>
  );
}