import asyncHandler from "express-async-handler";
import slugify from "slugify";
import Property from "../models/Property.js";

const buildSlug = async (title, existingId = null) => {
  let base = slugify(title, { lower: true, strict: true });
  let slug = base;
  let counter = 1;
  // ensure uniqueness
  while (true) {
    const query = { slug };
    if (existingId) query._id = { $ne: existingId };
    const exists = await Property.findOne(query);
    if (!exists) break;
    slug = `${base}-${counter++}`;
  }
  return slug;
};

// GET /api/properties  (public - only Published; admin can pass ?status=all)
export const getProperties = asyncHandler(async (req, res) => {
  const {
    city,
    propertyType,
    listingType,
    minPrice,
    maxPrice,
    bedrooms,
    search,
    tag,
    status,
    page = 1,
    limit = 12,
    sort = "-createdAt",
  } = req.query;

  const filter = {};

  // Public requests only ever see Published listings.
  // Admin dashboard requests (authenticated) can request any status.
  if (req.admin && status && status !== "all") {
    filter.status = status;
  } else if (req.admin && status === "all") {
    // no status filter
  } else {
    filter.status = "Published";
  }

  if (city) filter.city = new RegExp(`^${city}$`, "i");
  if (propertyType) filter.propertyType = propertyType;
  if (listingType) filter.listingType = listingType;
  if (tag) filter.tag = tag;
  if (bedrooms) filter.bedrooms = Number(bedrooms);
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }
  if (search) {
    filter.$text = { $search: search };
  }

  const skip = (Number(page) - 1) * Number(limit);

  const [items, total] = await Promise.all([
    Property.find(filter).sort(sort).skip(skip).limit(Number(limit)),
    Property.countDocuments(filter),
  ]);

  res.json({
    success: true,
    data: items,
    pagination: {
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      limit: Number(limit),
    },
  });
});

// GET /api/properties/:slug  (public - by slug; admin can fetch by id via /api/properties/id/:id)
export const getPropertyBySlug = asyncHandler(async (req, res) => {
  const property = await Property.findOne({ slug: req.params.slug });

  if (!property) {
    res.status(404);
    throw new Error("Property not found");
  }

  if (property.status !== "Published" && !req.admin) {
    res.status(404);
    throw new Error("Property not found");
  }

  // increment view count (fire and forget)
  Property.updateOne({ _id: property._id }, { $inc: { viewCount: 1 } }).catch(() => {});

  res.json({ success: true, data: property });
});

// GET /api/properties/id/:id  (admin only - fetch raw doc for editing)
export const getPropertyById = asyncHandler(async (req, res) => {
  const property = await Property.findById(req.params.id);
  if (!property) {
    res.status(404);
    throw new Error("Property not found");
  }
  res.json({ success: true, data: property });
});

// POST /api/properties  (admin only)
export const createProperty = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  payload.slug = await buildSlug(payload.title);
  payload.createdBy = req.admin._id;

  const property = await Property.create(payload);
  res.status(201).json({ success: true, data: property });
});

// PUT /api/properties/:id  (admin only - full control over every field)
export const updateProperty = asyncHandler(async (req, res) => {
  const property = await Property.findById(req.params.id);
  if (!property) {
    res.status(404);
    throw new Error("Property not found");
  }

  const payload = { ...req.body };

  // regenerate slug if title changed
  if (payload.title && payload.title !== property.title) {
    payload.slug = await buildSlug(payload.title, property._id);
  }

  Object.assign(property, payload);
  await property.save();

  res.json({ success: true, data: property });
});

// PATCH /api/properties/:id/status  (quick publish/unpublish/archive)
export const updatePropertyStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (!["Draft", "Published", "Archived"].includes(status)) {
    res.status(400);
    throw new Error("Invalid status value");
  }
  const property = await Property.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (!property) {
    res.status(404);
    throw new Error("Property not found");
  }
  res.json({ success: true, data: property });
});

// DELETE /api/properties/:id  (admin only)
export const deleteProperty = asyncHandler(async (req, res) => {
  const property = await Property.findByIdAndDelete(req.params.id);
  if (!property) {
    res.status(404);
    throw new Error("Property not found");
  }
  res.json({ success: true, message: "Property deleted" });
});

// GET /api/properties/meta/cities  (public - for filters)
export const getDistinctCities = asyncHandler(async (req, res) => {
  const cities = await Property.distinct("city", { status: "Published" });
  res.json({ success: true, data: cities.sort() });
});

// GET /api/properties/admin/stats  (admin dashboard summary)
export const getAdminStats = asyncHandler(async (req, res) => {
  const [total, published, draft, archived] = await Promise.all([
    Property.countDocuments(),
    Property.countDocuments({ status: "Published" }),
    Property.countDocuments({ status: "Draft" }),
    Property.countDocuments({ status: "Archived" }),
  ]);
  const totalViews = await Property.aggregate([
    { $group: { _id: null, views: { $sum: "$viewCount" } } },
  ]);

  res.json({
    success: true,
    data: {
      total,
      published,
      draft,
      archived,
      totalViews: totalViews[0]?.views || 0,
    },
  });
});
