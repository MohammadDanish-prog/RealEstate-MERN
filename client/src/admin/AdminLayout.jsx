import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const links = [
  { to: "/admin/dashboard", label: "Dashboard" },
  { to: "/admin/properties", label: "Properties" },
  { to: "/admin/leads", label: "Leads" },
];

export default function AdminLayout() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      <aside className="w-60 bg-ink-900 text-gray-300 flex flex-col">
        <div className="p-5 border-b border-gray-800">
          <span className="text-white font-semibold">Perfect Build Well</span>
          <div className="text-xs text-gray-500">Admin Panel</div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-lg text-sm ${isActive ? "bg-brand-600 text-white" : "hover:bg-gray-800"}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-3 border-t border-gray-800 text-sm">
          <div className="mb-2 text-white">{admin?.name}</div>
          <button onClick={handleLogout} className="text-gray-400 hover:text-white">
            Log out
          </button>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
