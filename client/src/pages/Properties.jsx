import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import PropertyCard from "../components/PropertyCard.jsx";
import { propertyApi } from "../api/services.js";

const TYPES = [
  "Residential Flat",
  "Luxury Apartment",
  "Villa",
  "Residential Plot",
  "Agricultural Land",
  "Commercial",
  "Industrial",
  "Investment Opportunity",
];

export default function Properties() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);

  const city = searchParams.get("city") || "";
  const propertyType = searchParams.get("propertyType") || "";
  const page = Number(searchParams.get("page") || 1);

  useEffect(() => {
    setLoading(true);
    propertyApi
      .list({ city, propertyType, page, limit: 9 })
      .then((res) => {
        setItems(res.data.data);
        setPagination(res.data.pagination);
      })
      .finally(() => setLoading(false));
  }, [city, propertyType, page]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete("page");
    setSearchParams(next);
  };

  return (
    <>
      <Seo
        title="Properties for Sale & Rent in India"
        description="Browse verified residential, commercial, and investment properties across India on Perfect Buildwell."
        canonicalPath="/properties"
      />
      <div className="container-xl py-10">
        <h1 className="text-2xl font-bold mb-6">Properties</h1>

        <div className="flex flex-wrap gap-3 mb-8">
          <input
            value={city}
            onChange={(e) => updateParam("city", e.target.value)}
            placeholder="Filter by city..."
            className="border border-gray-300 rounded-lg px-4 py-2 text-sm"
          />
          <select
            value={propertyType}
            onChange={(e) => updateParam("propertyType", e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 text-sm"
          >
            <option value="">All Types</option>
            {TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <p className="text-gray-500 py-10 text-center">Loading properties...</p>
        ) : items.length === 0 ? (
          <p className="text-gray-500 py-10 text-center">No properties match your filters.</p>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {items.map((p) => (
                <PropertyCard key={p._id} property={p} />
              ))}
            </div>
            {pagination.pages > 1 && (
              <div className="flex justify-center gap-2">
                {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => {
                      const next = new URLSearchParams(searchParams);
                      next.set("page", p);
                      setSearchParams(next);
                    }}
                    className={`w-9 h-9 rounded-lg text-sm ${
                      p === page ? "bg-brand-600 text-white" : "border border-gray-300"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
