import "dotenv/config";
import bcrypt from "bcryptjs";
import User from "../src/models/user.model.js";
import { connectDB } from "../src/db/connectDb.db.js";

const requiredEnv = ["MONGODB_URI", "ADMIN_EMAIL"];

const missing = requiredEnv.filter((key) => !process.env[key]);

if (missing.length) {
  console.error("Missing required environment variables:", missing.join(", "));
  process.exit(1);
}

const updateAdmin = async () => {
  await connectDB();

  const targetEmail = process.env.ADMIN_EMAIL.trim().toLowerCase();
  const newName = process.env.ADMIN_NEW_NAME?.trim();
  const newUsername = process.env.ADMIN_NEW_USERNAME?.trim();
  const newEmail = process.env.ADMIN_NEW_EMAIL?.trim().toLowerCase();
  const newPassword = process.env.ADMIN_NEW_PASSWORD?.trim();

  const admin = await User.findOne({ email: targetEmail, role: "admin" });

  if (!admin) {
    console.error(`No admin account found for ${targetEmail}`);
    process.exit(1);
  }

  if (newName) admin.name = newName;
  if (newUsername) admin.username = newUsername;
  if (newEmail) admin.email = newEmail;
  if (newPassword) admin.password = await bcrypt.hash(newPassword, 10);

  admin.role = "admin";
  await admin.save();

  console.log(`Admin updated successfully: ${admin.email}`);
  process.exit(0);
};

updateAdmin().catch((error) => {
  console.error("Admin update failed:", error.message);
  process.exit(1);
});
