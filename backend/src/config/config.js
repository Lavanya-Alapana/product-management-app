const dotenv = require("dotenv");

dotenv.config();

const config = {
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || "development",

  MONGODB_URL:
    process.env.MONGODB_URL || "mongodb://localhost:27017/product-management",

  LOG_LEVEL: process.env.LOG_LEVEL || "info",
  LOG_FILE_PATH: process.env.LOG_FILE_PATH || "./logs/app.log",
};

const validateConfig = () => {
  const requiredVars = ["MONGODB_URL"];
  const missingVars = requiredVars.filter((varName) => !process.env[varName]);

  if (missingVars.length > 0) {
    console.error(
      "❌ Missing required environment variables:",
      missingVars.join(", ")
    );
    console.error(
      "Please check your .env file and ensure all required variables are set."
    );
    process.exit(1);
  }
};

module.exports = {
  ...config,
  validateConfig,
};
