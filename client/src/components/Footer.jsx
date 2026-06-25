import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-gray-400 pt-16 pb-8">
      <div className="container-xl grid grid-cols-1 md:grid-cols-4 gap-10 text-sm">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-8 h-8 rounded-md bg-brand-600 text-white flex items-center justify-center font-bold">
              P
            </span>
            <span className="text-white font-semibold">Perfect Build Well</span>
          </div>
          <p>Building Trust. Creating Opportunities. Your premier partner in real estate across India.</p>
        </div>
        <div>
          <h4 className="text-white font-medium mb-3">Properties</h4>
          <ul className="space-y-2">
            <li><Link to="/properties?propertyType=Residential Flat">Residential Flats</Link></li>
            <li><Link to="/properties?propertyType=Villa">Villas</Link></li>
            <li><Link to="/properties?propertyType=Commercial">Commercial</Link></li>
            <li><Link to="/properties?propertyType=Agricultural Land">Agricultural Land</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-medium mb-3">Company</h4>
          <ul className="space-y-2">
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-medium mb-3">Get in Touch</h4>
          <ul className="space-y-2">
            <li><Link to="/contact">Talk to an Advisor</Link></li>
            <li><Link to="/admin/login">Admin Login</Link></li>
          </ul>
        </div>
      </div>
      <div className="container-xl mt-10 pt-6 border-t border-gray-800 text-xs flex flex-col sm:flex-row justify-between gap-2">
        <span>© {new Date().getFullYear()} Perfect Build Well. All rights reserved.</span>
        <div className="flex gap-4">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
