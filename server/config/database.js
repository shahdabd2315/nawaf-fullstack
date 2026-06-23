/**
 * Database Configuration
 * Handles MongoDB connection using Mongoose.
 * Centralizes connection logic so it can be reused and tested independently.
 */

const mongoose = require("mongoose");

/**
 * connectDatabase
 * Establishes a connection to MongoDB using the URI from environment variables.
 * Exits the process if the connection fails — there's no point running the server
 * without a database in this system.
 */
const connectDatabase = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB connection failed: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDatabase;
