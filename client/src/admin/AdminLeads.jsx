import { useEffect, useState } from "react";
import { leadApi } from "../api/services.js";

const STATUSES = ["New", "Contacted", "Qualified", "Closed", "Lost"];

export default function AdminLeads() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    leadApi.list({ limit: 100 }).then((res) => setItems(res.data.data)).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleStatus = async (id, status) => {
    await leadApi.updateStatus(id, status);
    load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this lead?")) return;
    await leadApi.remove(id);
    load();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Leads</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-gray-500">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Source</th>
              <th className="px-4 py-3">Property</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} className="px-4 py-6 text-center text-gray-500">Loading...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={6} className="px-4 py-6 text-center text-gray-500">No leads yet.</td></tr>
            ) : (
              items.map((l) => (
                <tr key={l._id} className="border-t border-gray-100">
                  <td className="px-4 py-3 font-medium">{l.name}</td>
                  <td className="px-4 py-3">{l.phone}</td>
                  <td className="px-4 py-3">{l.source}</td>
                  <td className="px-4 py-3">{l.property?.title || "—"}</td>
                  <td className="px-4 py-3">
                    <select value={l.status} onChange={(e) => handleStatus(l._id, e.target.value)} className="border border-gray-300 rounded px-2 py-1 text-xs">
                      {STATUSES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => handleDelete(l._id)} className="text-red-600 font-medium">Delete</button>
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
