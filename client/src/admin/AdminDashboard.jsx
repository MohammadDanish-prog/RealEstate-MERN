import { useEffect, useState } from "react";
import { propertyApi } from "../api/services.js";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    propertyApi.stats().then((res) => setStats(res.data.data));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          ["Total Properties", stats?.total],
          ["Published", stats?.published],
          ["Drafts", stats?.draft],
          ["Total Views", stats?.totalViews],
        ].map(([label, value]) => (
          <div key={label} className="card p-5">
            <div className="text-2xl font-bold">{value ?? "—"}</div>
            <div className="text-sm text-gray-500">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
