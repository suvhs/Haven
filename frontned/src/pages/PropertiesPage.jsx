import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import PropertyCard from "../components/PropertyCard";
import { ToastContainer, showToast } from "../components/Toast";
import api from "../api";
import "../css/PropertiesPage.css";

const MOCK_PROPERTIES=[
  {
    propertyId: "prop-001",
    title: "Luxury Apartment with Himalaya Views",
    location: "Lazimpat, Kathmandu",
    price: "NPR 4,20,00,000",
    beds: 3, baths: 2, sqft: 1750,
    imageUrl: "https://gharsansarnepal.com/image/16568548311.png",
    tag: "New Listing",
  },
  {
    propertyId: "prop-002",
    title: "Traditional Newari Townhouse",
    location: "Bhaktapur Durbar Square, Bhaktapur",
    price: "NPR 2,80,00,000",
    beds: 4, baths: 3, sqft: 2200,
    imageUrl: "https://gharsansarnepal.com/image/16568548311.png",
    tag: null,
  },
  {
    propertyId: "prop-003",
    title: "Lakeside Villa with Private Garden",
    location: "Lakeside, Pokhara",
    price: "NPR 5,50,00,000",
    beds: 3, baths: 3, sqft: 2800,
    imageUrl: "https://gharsansarnepal.com/image/16568548311.png",
    tag: "Hot",
  },
  {
    propertyId: "prop-004",
    title: "Modern Studio in the City Core",
    location: "New Baneshwor, Kathmandu",
    price: "NPR 95,00,000",
    beds: 1, baths: 1, sqft: 680,
    imageUrl: "https://gharsansarnepal.com/image/16568548311.png",
    tag: "Price Drop",
  },
  {
    propertyId: "prop-005",
    title: "Hilltop Bungalow with Panoramic Views",
    location: "Nagarkot, Bhaktapur",
    price: "NPR 3,75,00,000",
    beds: 3, baths: 2, sqft: 1950,
    imageUrl: "https://gharsansarnepal.com/image/16568548311.png",
    tag: null,
  },
  {
    propertyId: "prop-006",
    title: "Cosy Flat Near Patan Durbar",
    location: "Mangal Bazar, Lalitpur",
    price: "NPR 1,20,00,000",
    beds: 2, baths: 1, sqft: 820,
    imageUrl: "https://gharsansarnepal.com/image/16568548311.png",
    tag: "New Listing",
  },
  {
    propertyId: "prop-007",
    title: "Peaceful Retreat Near Buddha Stupa",
    location: "Boudha, Kathmandu",
    price: "NPR 2,10,00,000",
    beds: 3, baths: 2, sqft: 1600,
    imageUrl: "https://gharsansarnepal.com/image/16568548311.png",
    tag: null,
  },
  {
    propertyId: "prop-008",
    title: "Executive Penthouse in Prime Location",
    location: "Jhamsikhel, Lalitpur",
    price: "NPR 8,90,00,000",
    beds: 4, baths: 4, sqft: 3400,
    imageUrl: "https://gharsansarnepal.com/image/16568548311.png",
    tag: "Luxury",
  },
];

const FILTERS = ["All", "New Listing", "Price Drop", "Hot", "Luxury"];

export default function PropertiesPage() {
  const [favouriteIds, setFavouriteIds]=useState(new Set());
  const [togglingId, setTogglingId]=useState(null);
  const [filter, setFilter]=useState("All");
  const [search, setSearch]=useState("");
  const [loadingFavs, setLoadingFavs]=useState(true);

  useEffect(() => {
    api.get("/favourites")
      .then(({ data }) => {
        setFavouriteIds(new Set(data.favourites.map(f => f.propertyId)));
      })
      .catch(() => {})
      .finally(() => setLoadingFavs(false));
  }, []);

  const handleToggle=async(property) => {
    const alreadySaved = favouriteIds.has(property.propertyId);
    setTogglingId(property.propertyId);
    try {
      if (alreadySaved) {
        await api.delete(`/favourites/${property.propertyId}`);
        setFavouriteIds(prev => { const s = new Set(prev); s.delete(property.propertyId); return s; });
        showToast("Removed from favourites.");
      } else {
        await api.post("/favourites", property);
        setFavouriteIds(prev => new Set([...prev, property.propertyId]));
        showToast("Saved to favourites! ♡");
      }
    } catch (err) {
      showToast(err.response?.data?.error || "Something went wrong.", "error");
    } finally {
      setTogglingId(null);
    }
  };

  const filtered = MOCK_PROPERTIES.filter(p => {
    const matchFilter = filter === "All" || p.tag === filter;
    const matchSearch = !search ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <div className="properties">
      <Navbar />
      <ToastContainer />

      <main className="properties__main">
        <div className="properties__header">
          <h1 className="properties__title">Browse Properties</h1>
          <p className="properties__count">
            {filtered.length} listing{filtered.length !== 1 ? "s" : ""} found
          </p>
        </div>
        <div className="properties__toolbar">
          <div className="properties__search-wrap">
            <span className="properties__search-icon">🔍</span>
            <input
              type="text"
              className="properties__search"
              placeholder="Search by name or location…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="properties__filters">
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`properties__filter ${f === filter ? "properties__filter--active" : ""}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        {filtered.length === 0 ? (
          <div className="properties__empty">
            <p className="properties__empty-icon">🏘</p>
            <p className="properties__empty-title">No results found</p>
            <p className="properties__empty-sub">Try a different search or filter.</p>
          </div>
        ) : (
          <div className="properties__grid">
            {filtered.map(p => (
              <PropertyCard
                key={p.propertyId}
                property={p}
                isFavourited={!loadingFavs && favouriteIds.has(p.propertyId)}
                onToggle={handleToggle}
                loading={togglingId === p.propertyId}
              />
            ))}
          </div>
        )}

      </main>
    </div>
  );
}