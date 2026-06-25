import { Link, NavLink } from "react-router-dom";

const navLinks = [
  { to: "/properties", label: "Properties" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-40">
      <div className="container-xl flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-md bg-brand-600 text-white flex items-center justify-center font-bold">
            P
          </span>
          <span>
            <span className="block font-semibold leading-tight">Perfect Build Well</span>
            <span className="block text-[11px] text-gray-500 leading-tight">
              Building Trust. Creating Opportunities.
            </span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                isActive ? "text-brand-700" : "hover:text-brand-700 transition-colors"
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/admin/login" className="hidden sm:inline-block px-4 py-2 text-sm btn-outline">
            Sign In
          </Link>
          <Link to="/contact" className="px-4 py-2 text-sm btn-primary">
            List Property
          </Link>
        </div>
      </div>
    </header>
  );
}
