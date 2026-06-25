import asyncHandler from "express-async-handler";
import Lead from "../models/Lead.js";

// POST /api/leads  (public)
export const createLead = asyncHandler(async (req, res) => {
  const { name, phone, email, message, source, property } = req.body;

  if (!name || !phone) {
    res.status(400);
    throw new Error("Name and phone are required");
  }

  const lead = await Lead.create({ name, phone, email, message, source, property });
  res.status(201).json({ success: true, data: lead });
});

// GET /api/leads  (admin only)
export const getLeads = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (status) filter.status = status;

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Lead.find(filter).populate("property", "title slug").sort("-createdAt").skip(skip).limit(Number(limit)),
    Lead.countDocuments(filter),
  ]);

  res.json({
    success: true,
    data: items,
    pagination: { total, page: Number(page), pages: Math.ceil(total / Number(limit)) },
  });
});

// PATCH /api/leads/:id  (admin only - update status)
export const updateLeadStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const lead = await Lead.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (!lead) {
    res.status(404);
    throw new Error("Lead not found");
  }
  res.json({ success: true, data: lead });
});

// DELETE /api/leads/:id (admin only)
export const deleteLead = asyncHandler(async (req, res) => {
  const lead = await Lead.findByIdAndDelete(req.params.id);
  if (!lead) {
    res.status(404);
    throw new Error("Lead not found");
  }
  res.json({ success: true, message: "Lead deleted" });
});
