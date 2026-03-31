import { useState, useEffect, useCallback } from "react";
import Navbar from "../components/Navbar";
import PropertyCard from "../components/PropertyCard";
import { ToastContainer, showToast } from "../components/Toast";
import { useAuth } from "../context/AuthContext";
import api from "../api";
import "../css/DashboardPage.css";

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export default function DashboardPage() {
  const { user }=useAuth();
  const [favourites, setFavourites]=useState([]);
  const [loading, setLoading]=useState(true);
  const [togglingId, setTogglingId]=useState(null);

  const fetchFavourites=useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/favourites");
      setFavourites(data.favourites);
    } catch {
      showToast("Could not load favourites.", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() =>{ fetchFavourites(); }, [fetchFavourites]);

  const handleRemove=async (property) => {
    setTogglingId(property.propertyId);
    try {
      await api.delete(`/favourites/${property.propertyId}`);
      setFavourites(prev => prev.filter(f => f.propertyId !== property.propertyId));
      showToast("Removed from favourites.");
    } catch {
      showToast("Could not remove property.", "error");
    } finally {
      setTogglingId(null);
    }
  };

  return (
    <div className="dashboard">
      <Navbar />
      <ToastContainer />

      <main className="dashboard__main">

        <div className="dashboard__header">
          <div>
            <h1 className="dashboard__greeting">
              {greeting()}, {user?.name?.split(" ")[0]}
            </h1>
            <p className="dashboard__sub">Here are the properties you've saved.</p>
          </div>

          <div className="dashboard__stats">
            {[
              { label: "Saved", value: favourites.length },
              { label: "Role",  value: user?.role || "buyer" },
            ].map(({ label, value }) => (
              <div key={label} className="dashboard__stat">
                <p className="dashboard__stat-value">{value}</p>
                <p className="dashboard__stat-label">{label}</p>
              </div>
            ))}
          </div>
        </div>
        {loading ? (
          <div className="dashboard__grid">
            {[1, 2, 3].map(i => (
              <div key={i} className="dashboard__skeleton" />
            ))}
          </div>
        ) : favourites.length === 0 ? (
          <div className="dashboard__empty">
            <div className="dashboard__empty-icon">🏡</div>
            <h2 className="dashboard__empty-title">No saved properties yet</h2>
            <p className="dashboard__empty-sub">
              Browse listings and tap the heart icon to save a property here.
            </p>
            <a href="/properties" className="dashboard__empty-cta">
              Browse properties →
            </a>
          </div>
        ) : (
          <div className="dashboard__grid">
            {favourites.map(fav => (
              <PropertyCard
                key={fav._id}
                property={fav}
                isFavourited={true}
                onToggle={handleRemove}
                loading={togglingId === fav.propertyId}
              />
            ))}
          </div>
        )}

      </main>
    </div>
  );
}