import mongoose from "mongoose";

const connectDB = async (uri) => {
  try {
    const conn = await mongoose.connect(uri);
    console.log(`Connected to DB: ${conn.connection.host}`);

    // ✅ Get all collection names
    // const collections = await conn.connection.db.listCollections().toArray();

    // console.log("Collections in scholar_webnew:");
    // collections.forEach((c) => console.log(" -", c.name));
  } catch (error) {
    console.error("DB Connection Error:", error);
    process.exit(1);
  }
};

export { connectDB };
