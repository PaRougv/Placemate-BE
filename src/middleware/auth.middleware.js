import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const authMiddleware = async (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "Not logged in" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ⭐ FETCH FULL USER FROM DB
    const user = await User.findById(decoded.id)
      .populate("solvedQuestions")
      .select("-password");

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;   // ⭐ attach full user, not token payload
    next();

  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};