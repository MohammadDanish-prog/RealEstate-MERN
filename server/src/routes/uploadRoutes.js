import express from "express";
import { uploadImage, uploadImages, uploadDocument } from "../controllers/uploadController.js";
import { protect } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post("/image", protect, upload.single("file"), uploadImage);
router.post("/images", protect, upload.array("files", 20), uploadImages);
router.post("/document", protect, upload.single("file"), uploadDocument);

export default router;
