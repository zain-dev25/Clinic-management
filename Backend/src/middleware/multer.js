// middlewares/multer.js
import multer from "multer";

// ✅ Use MEMORY storage instead of disk storage
const storage = multer.memoryStorage();

// ✅ File type validation
function fileFilter(req, file, cb) {
  const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];
  if (!allowedTypes.includes(file.mimetype)) {
    cb(new Error("Only JPEG, PNG, and WebP images are allowed"), false);
  } else {
    cb(null, true);
  }
}

// ✅ Configure multer with memory storage
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit (reduced from 20MB)
});

// ✅ Middleware function
export const uploadMiddleware = (req, res, next) => {
  console.log("📤 Multer middleware called");
  
  // Accept both "file" and "image" field names
  upload.single("image")(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      console.error("❌ Multer error:", err);
      return res.status(400).json({ 
        message: err.message,
        code: err.code 
      });
    } else if (err) {
      console.error("❌ Upload error:", err);
      return res.status(400).json({ 
        message: err.message 
      });
    }
    
    // ✅ Log received file info
    if (req.file) {
      console.log("✅ File received:", {
        fieldname: req.file.fieldname,
        originalname: req.file.originalname,
        mimetype: req.file.mimetype,
        size: req.file.size,
        buffer: req.file.buffer ? "Buffer exists" : "No buffer"
      });
    } else {
      console.log("⚠️ No file received");
    }
    
    next();
  });
};

export default uploadMiddleware;











// Old COde  NEw code nhi chala to ye hi codechale ga


// // middlewares/multer.js
// import multer from "multer";
// import path from "path";

// // Temporary upload folder
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "uploads/"); // all files go here
//   },
//   filename: function (req, file, cb) {
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     cb(null, uniqueSuffix + path.extname(file.originalname)); // e.g. 173120123.jpg
//   },
// });

// // Optional: File type validation
// function fileFilter(req, file, cb) {
//   const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
//   if (!allowedTypes.includes(file.mimetype)) {
//     cb(new Error("Only JPEG and PNG images are allowed"), false);
//   } else {
//     cb(null, true);
//   }
// }

// const upload = multer({
//   storage,
//   fileFilter,
//   limits: { fileSize: 20 * 1024 * 1024 },   
// });

// export const uploadMiddleware = (req, res, next) => {
//     console.log("Muleter file",req.file)
//   // single file field name can be "file" or "image"
//   upload.single("file")(req, res, (err) => {
//     if (err instanceof multer.MulterError) {
//       return res.status(400).json({ message: err.message });
//     } else if (err) {
//       return res.status(400).json({ message: err.message });
//     }
//     next();
//   });
// };
// export default uploadMiddleware;