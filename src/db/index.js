import mongoose from "mongoose";
import { DB_NAME } from "../constant.js";

export const connectDB = async () => {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
        throw new Error("MONGO_URI environment variable is required");
    }

    console.log("MONGO:", "Connecting to database...");
    const mongo = await mongoose.connect(mongoUri);
    console.log("MONGO:", `Database connected: ${mongo.connection?.name}`);
}