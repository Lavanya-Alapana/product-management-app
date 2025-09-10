const express = require("express");
const cors = require("cors");

const { PORT, validateConfig } = require("./src/config/config");
const { connectToDatabase } = require("./src/config/database");
const { notFoundHandler } = require("./src/middlewares/notFound");
const { globalErrorHandler } = require("./src/middlewares/errorHandler");
const { requestLogger } = require("./src/middlewares/requestLogger");
const { rateLimiter } = require("./src/middlewares/rateLimiter");
const logger = require("./src/utils/logger");

const productRoutes = require("./routes/productRoutes");

// Validate configuration before starting server
validateConfig();

const app = express();

app.use(cors());
app.use(express.json());
app.use(requestLogger);

// Rate limiting
app.use(
  rateLimiter({
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 100, // limit each IP to 100 requests per windowMs
  })
);

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/products", productRoutes);

app.use(notFoundHandler);
app.use(globalErrorHandler);

connectToDatabase()
  .then(() => {
    app.listen(PORT, () => {
      logger.info(`Server started successfully`, {
        port: PORT,
        environment: process.env.NODE_ENV || "development",
      });
    });
  })
  .catch((err) => {
    logger.error("Fatal: unable to start server due to DB connection failure", {
      error: err.message,
      port: PORT,
    });
    process.exit(1);
  });
