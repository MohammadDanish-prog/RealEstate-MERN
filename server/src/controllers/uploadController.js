import asyncHandler from "express-async-handler";
import { uploadBufferToCloudinary } from "../utils/uploadHelper.js";

// POST /api/uploads/image  (field name: "file")
export const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error("No file uploaded");
  }
  const result = await uploadBufferToCloudinary(req.file.buffer, "images", "image");
  res.json({ success: true, url: result.secure_url, publicId: result.public_id });
});

// POST /api/uploads/images (multiple, field name: "files")
export const uploadImages = asyncHandler(async (req, res) => {
  if (!req.files || req.files.length === 0) {
    res.status(400);
    throw new Error("No files uploaded");
  }
  const uploads = await Promise.all(
    req.files.map((f) => uploadBufferToCloudinary(f.buffer, "images", "image"))
  );
  res.json({
    success: true,
    files: uploads.map((u) => ({ url: u.secure_url, publicId: u.public_id })),
  });
});

// POST /api/uploads/document (PDF brochures)
export const uploadDocument = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error("No file uploaded");
  }
  const result = await uploadBufferToCloudinary(req.file.buffer, "documents", "auto");
  const sizeLabel = `${(req.file.size / (1024 * 1024)).toFixed(1)} MB`;
  res.json({ success: true, url: result.secure_url, publicId: result.public_id, sizeLabel });
});
