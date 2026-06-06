// // require("dotenv").config();

// // const app = require("./app");
// // const connectDB = require("./config/db");

// // connectDB();

// // const PORT = process.env.PORT || 5000;

// // app.listen(PORT, () => {
// //   console.log(`Server running on port ${PORT}`);
// // });


// require("dotenv").config();

// const app = require("./app");
// const connectDB = require("./config/db");

// const startServer = async () => {
//   try {
//     await connectDB();

//     const PORT = process.env.PORT || 5000;

//     app.listen(PORT, () => {
//       console.log(`🚀 Server running on port ${PORT}`);
//     });
//   } catch (error) {
//     console.log("❌ Server Error:", error.message);
//   }
// };

// startServer();




require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    console.log("🔄 Connecting to MongoDB...");

    await connectDB();

    console.log("✅ MongoDB Connected");

    app.listen(PORT, () => {
      console.log(
        `🚀 Server running at http://localhost:${PORT}`
      );
      console.log(
        `📚 Books API: http://localhost:${PORT}/api/books`
      );
    });
  } catch (error) {
    console.error(
      "❌ Failed to start server:"
    );
    console.error(error);

    process.exit(1);
  }
};

startServer();

/*
=========================================
UNCAUGHT EXCEPTION
=========================================
*/
process.on(
  "uncaughtException",
  (error) => {
    console.error(
      "❌ Uncaught Exception:"
    );
    console.error(error);
    process.exit(1);
  }
);

/*
=========================================
UNHANDLED PROMISE REJECTION
=========================================
*/
process.on(
  "unhandledRejection",
  (reason) => {
    console.error(
      "❌ Unhandled Rejection:"
    );
    console.error(reason);
    process.exit(1);
  }
);