import "dotenv/config";
import bcrypt from "bcryptjs";
import User from "../src/models/user.model.js";
import { connectDB } from "../src/db/connectDb.db.js";

const requiredEnv = ["MONGODB_URI", "ADMIN_NAME", "ADMIN_USERNAME", "ADMIN_EMAIL", "ADMIN_PASSWORD"];

const missing = requiredEnv.filter((key) => !process.env[key]);

if (missing.length) {
  console.error("Missing required environment variables:", missing.join(", "));
  process.exit(1);
}

const seedAdmin = async () => {
  await connectDB();

  const email = process.env.ADMIN_EMAIL.trim().toLowerCase();
  const username = process.env.ADMIN_USERNAME.trim();
  const name = process.env.ADMIN_NAME.trim();
  const password = process.env.ADMIN_PASSWORD.trim();

  const adminUsers = await User.find({ role: "admin" }).select("_id email username role");

  if (adminUsers.length > 1) {
    console.error("Multiple admin users already exist. Keep only one seeded admin.");
    console.error(adminUsers.map((admin) => `- ${admin.email} (${admin.username})`).join("\n"));
    process.exit(1);
  }

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    existingUser.name = name;
    existingUser.username = username;
    existingUser.password = await bcrypt.hash(password, 10);
    existingUser.role = "admin";
    await existingUser.save();

    console.log(`Seeded admin updated successfully for ${email}`);
    process.exit(0);
  }

  if (adminUsers.length === 1) {
    console.error("An admin already exists, but not with the configured email. Please update the seeded admin instead.");
    process.exit(1);
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await User.create({
    name,
    username,
    email,
    password: hashedPassword,
    role: "admin"
  });

  console.log(`Admin seeded successfully with ${email}`);
  process.exit(0);
};

seedAdmin().catch((error) => {
  console.error("Admin seed failed:", error.message);
  process.exit(1);
});
