export const formatPrice = (value) => {
  if (value == null) return "";
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(value % 10000000 === 0 ? 0 : 2)} Cr`;
  if (value >= 100000) return `₹${(value / 100000).toFixed(value % 100000 === 0 ? 0 : 2)} L`;
  return `₹${value.toLocaleString("en-IN")}`;
};

export const propertyJsonLd = (property, url) => ({
  "@context": "https://schema.org",
  "@type": "Residence",
  name: property.title,
  description: property.description,
  url,
  address: {
    "@type": "PostalAddress",
    addressLocality: property.locality,
    addressRegion: property.city,
    postalCode: property.pincode,
    addressCountry: "IN",
  },
  numberOfRooms: property.bedrooms,
  floorSize: { "@type": "QuantitativeValue", value: property.areaSqft, unitCode: "FTK" },
});
