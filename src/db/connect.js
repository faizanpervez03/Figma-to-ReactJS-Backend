import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

function buildMongoUri() {
  if (process.env.MONGO_URI) return process.env.MONGO_URI;

  const user = process.env.MONGO_USER;
  const pass = process.env.MONGO_PASSWORD;
  const cluster = process.env.MONGO_CLUSTER;
  const dbName = process.env.MONGO_DB_NAME || "ecommerce_db";

  if (!user || !pass || !cluster) {
    throw new Error(
      "Missing MongoDB environment variables. Please set MONGO_USER, MONGO_PASSWORD and MONGO_CLUSTER or MONGO_URI."
    );
  }

  return `mongodb+srv://${encodeURIComponent(user)}:${encodeURIComponent(pass)}@${cluster}/${dbName}?retryWrites=true&w=majority`;
}

export async function connectDB() {
  const uri = buildMongoUri();
  try {
    await mongoose.connect(uri);
    console.log("MongoDB connected");
    return mongoose.connection;
  } catch (err) {
    console.error("MongoDB connection error:", err);
    throw err;
  }
}

export default connectDB;
