const mongoose = require("mongoose");

async function connectDB() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/dryeye";
  try {
    mongoose.set("strictQuery", true);
    await mongoose.connect(uri);
    console.log("MongoDB connected:", mongoose.connection.name);
    return true;
  } catch (err) {
    console.warn("MongoDB unavailable — running with in-memory fallback:", err.message);
    return false;
  }
}

module.exports = { connectDB };
