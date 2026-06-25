import mongoose from "mongoose";

const roomDimensionSchema = new mongoose.Schema(
  {
    label: { type: String, required: true }, // e.g. "Living Room"
    size: { type: String }, // e.g. "14' x 18'"
    areaSqft: { type: Number },
  },
  { _id: false }
);

const floorPlanConfigSchema = new mongoose.Schema(
  {
    type: { type: String, required: true }, // e.g. "2BHK"
    areaSqft: { type: Number, required: true },
    planImage: { type: String }, // image url
    totalCarpetAreaSqft: { type: Number },
    scaleNote: { type: String }, // e.g. "1cm = 4ft"
    rooms: [roomDimensionSchema],
  },
  { _id: false }
);

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },

    // Classification
    propertyType: {
      type: String,
      enum: [
        "Residential Flat",
        "Luxury Apartment",
        "Villa",
        "Residential Plot",
        "Agricultural Land",
        "Commercial",
        "Industrial",
        "Investment Opportunity",
      ],
      required: true,
    },
    listingType: {
      type: String,
      enum: ["Sale", "Rent"],
      default: "Sale",
    },
    status: {
      type: String,
      enum: ["Draft", "Published", "Archived"],
      default: "Draft",
    },
    tag: { type: String, enum: ["Featured", "New Launch", "Hot Deal", ""], default: "" },
    verified: { type: Boolean, default: false },
    possessionStatus: {
      type: String,
      enum: ["Ready to Move", "Under Construction", "New Launch"],
      default: "Ready to Move",
    },

    // Location
    address: { type: String },
    locality: { type: String, required: true },
    city: { type: String, required: true, index: true },
    state: { type: String },
    pincode: { type: String },
    coordinates: {
      lat: Number,
      lng: Number,
    },

    // Pricing
    price: { type: Number, required: true }, // store in rupees (raw number)
    priceDisplay: { type: String }, // e.g. "₹89 L" - optional override, auto-generated if blank
    pricePerSqft: { type: Number },
    negotiable: { type: Boolean, default: false },
    maintenancePerMonth: { type: Number },

    // Specs
    bedrooms: { type: Number },
    bathrooms: { type: Number },
    areaSqft: { type: Number },
    carpetAreaSqft: { type: Number },
    parking: { type: Number, default: 0 },
    floorNumber: { type: String }, // e.g. "12th of 24"
    facing: { type: String },
    ageOfPropertyYears: { type: Number },
    towerBlock: { type: String },

    // Content
    description: { type: String },
    highlights: [{ type: String }], // chips e.g. "2 Bedrooms", "East Facing"
    amenities: [{ type: String }],

    // Media
    coverImage: { type: String },
    images: [{ type: String }],
    brochureFile: { type: String }, // PDF url
    brochureFileSizeLabel: { type: String }, // e.g. "4.2 MB"

    // Floor plan tab (multiple configs e.g. 1BHK/2BHK/3BHK/Penthouse)
    floorPlans: [floorPlanConfigSchema],

    // 3D model (placeholder/coming soon support)
    threeDModel: {
      enabled: { type: Boolean, default: false },
      status: { type: String, enum: ["Coming Soon", "Live"], default: "Coming Soon" },
      modelUrl: { type: String }, // glb/gltf or embed url when live
      previewImage: { type: String },
    },

    // Advisor (assigned contact for this listing)
    advisor: {
      name: { type: String },
      role: { type: String, default: "Senior Property Advisor" },
      photo: { type: String },
      rating: { type: Number, default: 4.8 },
      reviewCount: { type: Number, default: 0 },
      phone: { type: String },
      whatsapp: { type: String },
    },

    // SEO fields - fully admin controlled
    seo: {
      metaTitle: { type: String },
      metaDescription: { type: String },
      keywords: [{ type: String }],
      canonicalUrl: { type: String },
      ogImage: { type: String },
      noindex: { type: Boolean, default: false },
    },

    viewCount: { type: Number, default: 0 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" },
  },
  { timestamps: true }
);

propertySchema.index({ title: "text", locality: "text", city: "text", description: "text" });
propertySchema.index({ city: 1, propertyType: 1, status: 1 });
propertySchema.index({ price: 1 });

const Property = mongoose.model("Property", propertySchema);
export default Property;
