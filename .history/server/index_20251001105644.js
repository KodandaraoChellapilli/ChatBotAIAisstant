// Import required packages
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config(); // Load environment variables from .env file

// Create an Express application
const app = express();

// --- Middleware setup ---
// Allow cross-origin requests (so frontend can talk to backend)
app.use(cors());
// Parse incoming JSON data in requests
app.use(express.json());

// --- Connect to MongoDB ---
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("✅ Successfully connected to MongoDB");

    // Start the server *only after* database connection is successful
    app.listen(process.env.PORT, () => {
      console.log(`🚀 Server is up and running on port ${process.env.PORT}`);
    });
  })
  .catch((err) => {
    // If MongoDB connection fails, log the error and stop the app
    console.error("❌ Failed to connect to MongoDB:", err.message);
    process.exit(1);
  });
