import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const isAdmin = async (req, res, next) => {
  try {
    /* ================= CHECK TOKEN ================= */
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not logged in",
      });
    }

    /* ================= VERIFY TOKEN ================= */
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    /* ================= FIND USER ================= */
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    /* ================= CHECK ROLE ================= */
    if (user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin access only",
      });
    }

    /* ================= ATTACH USER ================= */
    req.user = user;

    next();

  } catch (error) {
    console.error("Admin middleware error:", error);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};