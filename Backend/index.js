import express from "express";
import cors from "cors";
import router from "./src/routes/route.js";
import { connectDB } from "./src/config/db.js";
import { configDotenv } from "dotenv";
configDotenv()

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Hello, World! Server is up and running.");
});



// Global connection state
// let isConnected = false;

// Middleware to ensure DB connection
// app.use(async (req, res, next) => {
//   if (!isConnected) {
//     try {
//       await connectDB();
//       isConnected = true;
//       console.log("✅ Connected to MongoDB");
//     } catch (error) {
//       console.error("❌ Failed to connect to MongoDB:", error);
//       return res.status(500).json({ 
//         message: "Database connection failed",
//         error: error.message 
//       });
//     }
//   }
//   next();
// });

app.use(router);

export default app;

// ONLY USE FOR LOCALHOST

app.listen(5000, async () => {
  console.log(" Server is running on port 5000")
  try {
    await connectDB();
    console.log(" Connected to MongoDB");
  } catch (error) {
    console.error(" Failed to connect to MongoDB:", error);
  }
});
