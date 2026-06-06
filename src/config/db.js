const mongoose = require("mongoose");

let connectionPromise;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!process.env.MONGO_URI) {
    const error = new Error("MONGO_URI is not configured");
    error.statusCode = 503;
    throw error;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(process.env.MONGO_URI)
      .then(() => {
        console.log("MongoDB Connected");
        return mongoose.connection;
      })
      .catch((error) => {
        connectionPromise = undefined;
        error.statusCode = 503;
        throw error;
      });
  }

  return connectionPromise;
};

module.exports = connectDB;
