import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import { propertyApi, leadApi } from "../api/services.js";
import { formatPrice, propertyJsonLd } from "../utils/format.js";

export default function PropertyDetail() {
  const { slug } = useParams();
  const [property, setProperty] = useState(null);
  const [tab, setTab] = useState("brochure");
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [leadForm, setLeadForm] = useState({ name: "", phone: "" });
  const [leadSent, setLeadSent] = useState(false);

  useEffect(() => {
    setLoading(true);
    propertyApi
      .getBySlug(slug)
      .then((res) => setProperty(res.data.data))
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleLead = async (e) => {
    e.preventDefault();
    try {
      await leadApi.create({ ...leadForm, source: "property_callback", property: property._id });
      setLeadSent(true);
    } catch {
      alert("Something went wrong, please try again.");
    }
  };

  if (loading) return <p className="text-center py-20 text-gray-500">Loading...</p>;
  if (notFound || !property) return <p className="text-center py-20 text-gray-500">Property not found.</p>;

  const p = property;
  const canonicalPath = `/properties/${p.slug}`;
  const fullUrl = `https://perfectbuildwell.com${canonicalPath}`;
  const activeFloorPlan = p.floorPlans?.[0];

  return (
    <>
      <Seo
        title={p.seo?.metaTitle || p.title}
        description={p.seo?.metaDescription || p.description}
        canonicalPath={p.seo?.canonicalUrl || canonicalPath}
        noindex={p.seo?.noindex}
        jsonLd={propertyJsonLd(p, fullUrl)}
      />

      <div className="container-xl py-6">
        <nav className="text-xs text-gray-500 mb-4">
          Home &gt; {p.city} &gt; {p.locality} &gt; {p.title}
        </nav>

        {/* Image gallery */}
        <div className="grid grid-cols-3 gap-2 mb-6 h-80">
          <div className="col-span-2 bg-gray-100 rounded-xl overflow-hidden">
            {p.coverImage && <img src={p.coverImage} alt={p.title} className="w-full h-full object-cover" />}
          </div>
          <div className="grid grid-rows-2 gap-2">
            {(p.images || []).slice(0, 2).map((img, i) => (
              <div key={i} className="bg-gray-100 rounded-xl overflow-hidden">
                <img src={img} alt={`${p.title} ${i + 2}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-2">
              {p.verified && (
                <span className="bg-brand-50 text-brand-700 text-xs px-2 py-1 rounded-full">Verified</span>
              )}
              <span className="bg-brand-600 text-white text-xs px-2 py-1 rounded-full">
                {p.possessionStatus}
              </span>
            </div>
            <h1 className="text-2xl font-bold mb-1">{p.title}</h1>
            <p className="text-gray-500 mb-6">
              {p.locality}, {p.city} — {p.pincode}
            </p>

            {/* Tabs */}
            <div className="flex border-b border-gray-200 mb-6 text-sm">
              <button
                onClick={() => setTab("brochure")}
                className={`px-4 py-2 border-b-2 ${
                  tab === "brochure" ? "border-brand-600 text-brand-700 font-medium" : "border-transparent text-gray-500"
                }`}
              >
                Brochure
              </button>
              <button
                onClick={() => setTab("floorplan")}
                className={`px-4 py-2 border-b-2 ${
                  tab === "floorplan" ? "border-brand-600 text-brand-700 font-medium" : "border-transparent text-gray-500"
                }`}
              >
                Floor Plan
              </button>
              <span className="px-4 py-2 text-gray-400 cursor-not-allowed">
                3D Model <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded ml-1">Coming Soon</span>
              </span>
            </div>

            {tab === "brochure" && (
              <div>
                <h2 className="font-semibold mb-2">About This Property</h2>
                <p className="text-gray-600 mb-6 whitespace-pre-line">{p.description}</p>

                {p.highlights?.length > 0 && (
                  <>
                    <h3 className="font-semibold mb-3">Property Highlights</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                      {p.highlights.map((h) => (
                        <div key={h} className="card px-3 py-2 text-sm">
                          {h}
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {p.amenities?.length > 0 && (
                  <>
                    <h3 className="font-semibold mb-3">Amenities</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                      {p.amenities.map((a) => (
                        <div key={a} className="card px-3 py-2 text-sm">
                          {a}
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {p.brochureFile && (
                  <div className="card flex items-center justify-between p-4 bg-brand-50">
                    <div>
                      <div className="font-medium">Download Full Brochure</div>
                      <div className="text-xs text-gray-500">
                        PDF {p.brochureFileSizeLabel ? `• ${p.brochureFileSizeLabel}` : ""} • Includes all specs, legal documents & payment plan
                      </div>
                    </div>
                    <a href={p.brochureFile} target="_blank" rel="noreferrer" className="btn-primary px-4 py-2 text-sm">
                      Download
                    </a>
                  </div>
                )}
              </div>
            )}

            {tab === "floorplan" && (
              <div>
                {activeFloorPlan ? (
                  <>
                    <h2 className="font-semibold mb-1">{activeFloorPlan.type} Floor Plan</h2>
                    <p className="text-sm text-gray-500 mb-4">
                      {p.towerBlock ? `${p.towerBlock} — ` : ""}Total carpet area:{" "}
                      {activeFloorPlan.totalCarpetAreaSqft} sq.ft
                    </p>
                    {activeFloorPlan.planImage && (
                      <img
                        src={activeFloorPlan.planImage}
                        alt={`${activeFloorPlan.type} floor plan`}
                        className="w-full rounded-xl border border-gray-200 mb-6"
                      />
                    )}
                    {activeFloorPlan.rooms?.length > 0 && (
                      <div className="space-y-2 mb-4">
                        {activeFloorPlan.rooms.map((r) => (
                          <div key={r.label} className="flex justify-between card px-4 py-2 text-sm">
                            <span>
                              {r.label} <span className="text-gray-400">{r.size}</span>
                            </span>
                            <span className="font-medium">{r.areaSqft} sq.ft</span>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="bg-ink-900 text-white rounded-xl px-4 py-3 flex justify-between font-medium">
                      <span>Total Carpet Area</span>
                      <span>{activeFloorPlan.totalCarpetAreaSqft} sq.ft</span>
                    </div>

                    {p.floorPlans.length > 1 && (
                      <div className="mt-6">
                        <h3 className="font-semibold mb-2">Other Configurations Available</h3>
                        <div className="flex gap-3 flex-wrap">
                          {p.floorPlans.map((fp) => (
                            <div key={fp.type} className="card px-4 py-2 text-sm text-center">
                              <div className="font-medium">{fp.type}</div>
                              <div className="text-gray-500">{fp.areaSqft} sq.ft</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <p className="text-gray-500">Floor plan details are not available for this property yet.</p>
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="card p-5">
              <div className="text-2xl font-bold mb-1">{p.priceDisplay || formatPrice(p.price)}</div>
              {p.negotiable && <span className="text-xs bg-brand-50 text-brand-700 px-2 py-1 rounded-full">Negotiable</span>}
              <div className="text-sm text-gray-500 mt-2">
                {p.pricePerSqft ? `₹${p.pricePerSqft.toLocaleString("en-IN")} per sq.ft • All inclusive` : null}
              </div>
              <div className="border-t border-gray-100 mt-4 pt-4 space-y-2 text-sm">
                {p.maintenancePerMonth != null && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Maintenance</span>
                    <span>₹{p.maintenancePerMonth.toLocaleString("en-IN")}/month</span>
                  </div>
                )}
                {p.floorNumber && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Floor</span>
                    <span>{p.floorNumber}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-500">Possession</span>
                  <span>{p.possessionStatus}</span>
                </div>
                {p.ageOfPropertyYears != null && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Age of Property</span>
                    <span>{p.ageOfPropertyYears} Years</span>
                  </div>
                )}
              </div>
            </div>

            {p.advisor?.name && (
              <div className="card p-5">
                <h3 className="font-semibold mb-3">Your Dedicated Advisor</h3>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
                    {p.advisor.photo && <img src={p.advisor.photo} alt={p.advisor.name} className="w-full h-full object-cover" />}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{p.advisor.name}</div>
                    <div className="text-xs text-gray-500">{p.advisor.role}</div>
                  </div>
                </div>

                {leadSent ? (
                  <p className="text-sm text-brand-700">Thanks! Your advisor will call you shortly.</p>
                ) : (
                  <form onSubmit={handleLead} className="space-y-2 mb-3">
                    <input
                      required
                      placeholder="Your name"
                      value={leadForm.name}
                      onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    />
                    <input
                      required
                      placeholder="Phone number"
                      value={leadForm.phone}
                      onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    />
                    <button type="submit" className="btn-primary w-full py-2 text-sm">
                      Request a Callback
                    </button>
                  </form>
                )}

                <div className="grid grid-cols-2 gap-2">
                  <a href={`tel:${p.advisor.phone}`} className="btn-outline text-center py-2 text-sm">
                    Call
                  </a>
                  <a href={`https://wa.me/${p.advisor.whatsapp}`} className="btn-outline text-center py-2 text-sm">
                    WhatsApp
                  </a>
                </div>
              </div>
            )}

            <a href="/contact" className="block btn-primary text-center py-3 text-sm">
              Schedule a Site Visit
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
