import { useState } from "react";
import "../css/PropertyCard.css";

const HeartIcon = ({ filled }) => (
  <svg width="18" height="18" viewBox="0 0 24 24"
    fill={filled ? "#c4622d" : "none"}
    stroke={filled ? "#c4622d" : "currentColor"}
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);


export default function PropertyCard({ property, isFavourited, onToggle, loading }) {
  const [imgError, setImgError]=useState(false);

  return (
    <div className="card">
      <div className="card__image-wrap">
        <img
          src={imgError ? FALLBACK_IMG : property.imageUrl}
          alt={property.title}
          onError={() => setImgError(true)}
          className="card__image"
        />
        {property.tag && (
          <span className="card__tag">{property.tag}</span>
        )}
        <button
          className={`card__heart ${isFavourited ? "card__heart--active" : ""} ${loading ? "card__heart--disabled" : ""}`}
          onClick={() => onToggle(property)}
          disabled={loading}
          title={isFavourited ? "Remove from favourites" : "Add to favourites"}
        >
          <HeartIcon filled={isFavourited} />
        </button>
      </div>

      <div className="card__body">
        <p className="card__title">{property.title}</p>
        <p className="card__location">📍 {property.location}</p>

        <div className="card__stats">
          {[
            { label: "Beds",  value: property.beds },
            { label: "Baths", value: property.baths },
            { label: "Sqft",  value: property.sqft?.toLocaleString() },
          ].map(({ label, value }) => (
            <div key={label} className="card__stat">
              <p className="card__stat-value">{value}</p>
              <p className="card__stat-label">{label}</p>
            </div>
          ))}
        </div>

        <div className="card__footer">
          <p className="card__price">{property.price}</p>
          <button
            className={`card__save ${isFavourited ? "card__save--saved" : ""}`}
            onClick={() => onToggle(property)}
            disabled={loading}
          >
            {isFavourited ? "Remove" : "♡ Save"}
          </button>
        </div>
      </div>
    </div>
  );
}