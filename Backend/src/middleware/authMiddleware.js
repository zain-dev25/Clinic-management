import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";


export const verifyJWT = async (req, res, next) => {
  try {
    // Get token from cookies OR Authorization header
    const token =
      req.cookies?.accessToken ||
      req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Unauthorized request - Token missing",
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

    // Find user from DB using ID inside token
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        message: "Invalid Access Token - User not found",
      });
    }

    // Attach user to request object
    req.user = user;

    next(); // Continue
  } catch (error) {
    console.error("JWT Error:", error);
    return res.status(401).json({
      message: "Invalid or Expired Token",
      error: error.message,
    });
  }
};
;