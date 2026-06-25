import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import PropertyCard from "../components/PropertyCard.jsx";
import { propertyApi, leadApi } from "../api/services.js";

const CATEGORIES = [
  "Residential Flat",
  "Luxury Apartment",
  "Villa",
  "Residential Plot",
  "Agricultural Land",
  "Commercial",
  "Industrial",
  "Investment Opportunity",
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [searchCity, setSearchCity] = useState("");
  const [callbackForm, setCallbackForm] = useState({ name: "", phone: "" });
  const [callbackSent, setCallbackSent] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    propertyApi
      .list({ limit: 6, sort: "-createdAt" })
      .then((res) => setFeatured(res.data.data))
      .catch(() => {});
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/properties${searchCity ? `?city=${encodeURIComponent(searchCity)}` : ""}`);
  };

  const handleCallback = async (e) => {
    e.preventDefault();
    try {
      await leadApi.create({ ...callbackForm, source: "homepage_cta" });
      setCallbackSent(true);
    } catch (err) {
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <>
      <Seo
        title="Real Estate in India — Buy, Sell & Invest"
        description="Perfect Buildwell is India's trusted real estate platform for residential, commercial and investment properties. Verified listings, expert advisors, transparent paperwork."
        canonicalPath="/"
      />

      {/* Hero */}
      <section className="relative bg-ink-900 text-white">
        <div className="container-xl py-20 text-center">
          <span className="inline-block bg-brand-600/20 text-brand-400 text-xs px-3 py-1 rounded-full mb-4">
            India's Premium Real Estate Platform
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Find Your Perfect <span className="text-brand-500">Home</span> & Investment
          </h1>
          <p className="text-gray-300 max-w-xl mx-auto mb-8">
            Explore premium residential, commercial & investment properties across India with Perfect Build Well.
          </p>

          <form
            onSubmit={handleSearch}
            className="bg-white rounded-xl p-2 flex flex-col sm:flex-row gap-2 max-w-2xl mx-auto"
          >
            <input
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              placeholder="Search city, locality or project..."
              className="flex-1 px-4 py-2 rounded-lg text-ink-900 outline-none"
            />
            <button type="submit" className="btn-primary px-6 py-2">
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-ink-800 text-white">
        <div className="container-xl py-6 grid grid-cols-2 sm:grid-cols-5 gap-6 text-center text-sm">
          {[
            ["12,000+", "Properties Listed"],
            ["8,500+", "Happy Clients"],
            ["25+", "Cities Covered"],
            ["₹2,400 Cr+", "Deals Closed"],
            ["15+", "Years of Trust"],
          ].map(([num, label]) => (
            <div key={label}>
              <div className="text-xl font-semibold">{num}</div>
              <div className="text-gray-400">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container-xl py-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="text-brand-700 text-xs font-semibold uppercase">Explore</span>
            <h2 className="text-2xl font-bold">Property Categories</h2>
          </div>
          <Link to="/properties" className="text-brand-700 text-sm font-medium">
            View all categories →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              to={`/properties?propertyType=${encodeURIComponent(cat)}`}
              className="card p-4 hover:shadow-md transition-shadow"
            >
              <div className="font-medium text-sm">{cat}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured properties */}
      <section className="bg-gray-50 py-16">
        <div className="container-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-brand-700 text-xs font-semibold uppercase">Handpicked</span>
              <h2 className="text-2xl font-bold">Featured Properties</h2>
            </div>
            <Link to="/properties" className="text-brand-700 text-sm font-medium">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.length > 0 ? (
              featured.map((p) => <PropertyCard key={p._id} property={p} />)
            ) : (
              <p className="text-gray-500 col-span-3 text-center py-10">
                No properties published yet. Add some from the admin panel.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-600 text-white">
        <div className="container-xl py-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold mb-1">Ready to Find Your Dream Property?</h2>
            <p className="text-brand-50">Talk to our expert advisors today — it's free, fast, and obligation-free.</p>
          </div>
          {callbackSent ? (
            <p className="font-medium">Thanks! We'll call you back shortly.</p>
          ) : (
            <form onSubmit={handleCallback} className="flex gap-2 w-full sm:w-auto">
              <input
                required
                value={callbackForm.name}
                onChange={(e) => setCallbackForm({ ...callbackForm, name: e.target.value })}
                placeholder="Your name"
                className="px-4 py-2 rounded-lg text-ink-900 outline-none flex-1"
              />
              <input
                required
                value={callbackForm.phone}
                onChange={(e) => setCallbackForm({ ...callbackForm, phone: e.target.value })}
                placeholder="Phone"
                className="px-4 py-2 rounded-lg text-ink-900 outline-none flex-1"
              />
              <button type="submit" className="bg-ink-900 text-white px-5 py-2 rounded-lg font-medium">
                Get Free Callback
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
