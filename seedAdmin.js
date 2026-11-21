import dotenv from "dotenv";
import mongoose from "mongoose";
import User from "./server/models/user.js";

dotenv.config();

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: "Portfolio"
        });
        console.log("Connected to MongoDB");

        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPassword = process.env.ADMIN_PASSWORD;

        if (!adminEmail || !adminPassword) {
            throw new Error("Admin credentials are missing from .env");
        }

        let admin = await User.findOne({ email: adminEmail });

        if (admin) {
            admin.role = "admin";
            await admin.save();
            console.log("Existing account promoted to Admin");
        } else {
            admin = new User({
                name: "Portfolio Administrator",
                email: adminEmail,
                password: adminPassword,
                role: "admin"
            });
            await admin.save();
            console.log("Admin account created successfully");
        }

    } catch (error) {
        console.error("Admin setup failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

seedAdmin();
