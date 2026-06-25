import { Link } from "react-router-dom";
import { formatPrice } from "../utils/format.js";

export default function PropertyCard({ property }) {
  const p = property;
  return (
    <div className="card overflow-hidden flex flex-col">
      <div className="relative h-48 bg-gray-100">
        {p.coverImage ? (
          <img src={p.coverImage} alt={p.title} className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">No image</div>
        )}
        {p.tag && (
          <span className="absolute top-3 left-3 bg-brand-600 text-white text-xs px-2 py-1 rounded-md">
            {p.tag}
          </span>
        )}
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-brand-700 font-medium">{p.propertyType}</span>
          <span className="font-semibold">{p.priceDisplay || formatPrice(p.price)}</span>
        </div>
        <h3 className="font-semibold mb-1 line-clamp-1">{p.title}</h3>
        <p className="text-sm text-gray-500 mb-3">
          {p.locality}, {p.city}
        </p>
        <div className="text-xs text-gray-500 flex gap-3 mb-4">
          {p.bedrooms != null && <span>{p.bedrooms} Beds</span>}
          {p.bathrooms != null && <span>{p.bathrooms} Baths</span>}
          {p.areaSqft != null && <span>{p.areaSqft} sq.ft</span>}
        </div>
        <Link to={`/properties/${p.slug}`} className="mt-auto text-center btn-primary py-2 text-sm">
          View Details
        </Link>
      </div>
    </div>
  );
}
