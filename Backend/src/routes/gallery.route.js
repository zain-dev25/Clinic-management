import { Router } from "express";
import { AllGallery, DeleteGallery, UploadGallery } from "../Controller/gallery.js";
import uploadMiddleware from "../middleware/multer.js";
import { verifyJWT } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/all-gallery", AllGallery);
router.post("/upload-gallery",verifyJWT, uploadMiddleware, UploadGallery);
router.delete("/delete-gallery/:id",verifyJWT, DeleteGallery);

export default router;
