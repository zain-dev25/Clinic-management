import { Router } from "express";
import uploadMiddleware from "../middleware/multer.js";
import { AllOfferCourses, DeleteOfferceCourse, UploadOfferCourse } from "../Controller/offer-course.js";
import { verifyJWT } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/offer-course", AllOfferCourses);
router.post("/upload-offer-course",verifyJWT, uploadMiddleware, UploadOfferCourse);
router.delete("/delete-offer-course/:id",verifyJWT, DeleteOfferceCourse);

export default router;
