import User from "../models/User.js";

// Creates the admin account from .env on first boot, or promotes it to
// admin if it already exists as a creative/client. Safe to run every
// server start — it's a no-op once the account is already an admin.
const seedAdmin = async () => {
  const { ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME, ADMIN_PHONE } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.log("No ADMIN_EMAIL/ADMIN_PASSWORD set — skipping admin seed.");
    return;
  }

  let admin = await User.findOne({ email: ADMIN_EMAIL.toLowerCase() });

  if (!admin) {
    admin = await User.create({
      fullName: ADMIN_NAME || "Admin",
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      phone: ADMIN_PHONE || "0000000000",
      role: "admin",
    });
    console.log(`Admin account created: ${ADMIN_EMAIL}`);
  } else if (admin.role !== "admin") {
    admin.role = "admin";
    await admin.save();
    console.log(`Existing account promoted to admin: ${ADMIN_EMAIL}`);
  }
};

export default seedAdmin;
