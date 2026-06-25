import express from "express";
import {
  getProperties,
  getPropertyBySlug,
  getPropertyById,
  createProperty,
  updateProperty,
  updatePropertyStatus,
  deleteProperty,
  getDistinctCities,
  getAdminStats,
} from "../controllers/propertyController.js";
import { protect, optionalAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public + admin-aware
router.get("/", optionalAuth, getProperties);
router.get("/meta/cities", getDistinctCities);

// Admin-only
router.get("/admin/stats", protect, getAdminStats);
router.get("/id/:id", protect, getPropertyById);
router.post("/", protect, createProperty);
router.put("/:id", protect, updateProperty);
router.patch("/:id/status", protect, updatePropertyStatus);
router.delete("/:id", protect, deleteProperty);

// Public by slug (keep last - catches remaining GET /:slug)
router.get("/:slug", optionalAuth, getPropertyBySlug);

export default router;
