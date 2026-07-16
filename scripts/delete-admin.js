import "dotenv/config";
import User from "../src/models/user.model.js";
import { connectDB } from "../src/db/connectDb.db.js";

const requiredEnv = ["MONGODB_URI", "ADMIN_EMAIL"];

const missing = requiredEnv.filter((key) => !process.env[key]);

if (missing.length) {
  console.error("Missing required environment variables:", missing.join(", "));
  process.exit(1);
}

const deleteAdmin = async () => {
  await connectDB();

  const email = process.env.ADMIN_EMAIL.trim().toLowerCase();

  const admin = await User.findOne({ email, role: "admin" });

  if (!admin) {
    console.error(`No admin account found for ${email}`);
    process.exit(1);
  }

  await User.deleteOne({ _id: admin._id });

  console.log(`Admin deleted successfully: ${email}`);
  process.exit(0);
};

deleteAdmin().catch((error) => {
  console.error("Admin delete failed:", error.message);
  process.exit(1);
});
