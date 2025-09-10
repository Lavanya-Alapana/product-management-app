const mongoose = require("mongoose");
const logger = require("../utils/logger");
const { MONGODB_URL } = require("./config");

async function connectToDatabase() {
  if (!MONGODB_URL) {
    logger.error(
      "Database connection failed: Missing MONGODB_URL in environment"
    );
    throw new Error("Missing MONGODB_URL in environment");
  }

  try {
    mongoose.set("strictQuery", true);
    await mongoose.connect(MONGODB_URL, {
      autoIndex: true,
      maxPoolSize: 10,
    });
    logger.info("Database connected successfully", {
      uri: MONGODB_URL.replace(/\/\/.*@/, "//***:***@"),
    });
  } catch (error) {
    logger.error("Database connection failed", {
      error: error.message,
      uri: MONGODB_URL.replace(/\/\/.*@/, "//***:***@"),
    });
    throw error;
  }
}

module.exports = { connectToDatabase };
