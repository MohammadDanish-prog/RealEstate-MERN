import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { propertyApi } from "../api/services.js";
import { formatPrice } from "../utils/format.js";

export default function AdminPropertyList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");

  const load = () => {
    setLoading(true);
    propertyApi
      .list({ status: statusFilter, limit: 100, sort: "-updatedAt" })
      .then((res) => setItems(res.data.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const handleStatusChange = async (id, status) => {
    await propertyApi.updateStatus(id, status);
    load();
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    await propertyApi.remove(id);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Properties</h1>
        <Link to="/admin/properties/new" className="btn-primary px-4 py-2 text-sm">
          + Add Property
        </Link>
      </div>

      <div className="flex gap-2 mb-4">
        {["all", "Published", "Draft", "Archived"].map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-sm ${
              statusFilter === s ? "bg-brand-600 text-white" : "bg-white border border-gray-300"
            }`}
          >
            {s === "all" ? "All" : s}
          </button>
        ))}
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-gray-500">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">City</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Views</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center text-gray-500">
                  Loading...
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center text-gray-500">
                  No properties found.
                </td>
              </tr>
            ) : (
              items.map((p) => (
                <tr key={p._id} className="border-t border-gray-100">
                  <td className="px-4 py-3 font-medium">{p.title}</td>
                  <td className="px-4 py-3">{p.city}</td>
                  <td className="px-4 py-3">{p.propertyType}</td>
                  <td className="px-4 py-3">{p.priceDisplay || formatPrice(p.price)}</td>
                  <td className="px-4 py-3">
                    <select
                      value={p.status}
                      onChange={(e) => handleStatusChange(p._id, e.target.value)}
                      className="border border-gray-300 rounded px-2 py-1 text-xs"
                    >
                      <option>Draft</option>
                      <option>Published</option>
                      <option>Archived</option>
                    </select>
                  </td>
                  <td className="px-4 py-3">{p.viewCount}</td>
                  <td className="px-4 py-3 text-right space-x-3">
                    <Link to={`/admin/properties/${p._id}/edit`} className="text-brand-700 font-medium">
                      Edit
                    </Link>
                    <button onClick={() => handleDelete(p._id, p.title)} className="text-red-600 font-medium">
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
