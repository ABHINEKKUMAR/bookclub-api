// // // // // const express = require("express");
// // // // // const cors = require("cors");
// // // // // const helmet = require("helmet");

// // // // // const authRoutes = require("./routes/authRoutes");

// // // // // const app = express();

// // // // // app.use(express.json());
// // // // // app.use(cors());
// // // // // app.use(helmet());

// // // // // app.use("/api/auth", authRoutes);

// // // // // app.get("/", (req, res) => {
// // // // //   res.send("BookClub API Running");
// // // // // });

// // // // // module.exports = app;



// // // // const express = require("express");

// // // // const cors = require("cors");

// // // // const helmet = require("helmet");

// // // // const rateLimit = require(
// // // //   "express-rate-limit"
// // // // );

// // // // const authRoutes = require(
// // // //   "./routes/authRoutes"
// // // // );

// // // // const app = express();

// // // // /* SECURITY */

// // // // app.use(helmet());

// // // // app.use(
// // // //   cors({
// // // //     origin:
// // // //       "http://localhost:3000",
// // // //     credentials: true,
// // // //   })
// // // // );

// // // // /* RATE LIMIT */

// // // // const limiter = rateLimit({
// // // //   windowMs: 15 * 60 * 1000,
// // // //   max: 100,
// // // // });

// // // // app.use(limiter);

// // // // /* BODY PARSER */

// // // // app.use(express.json());

// // // // app.use(
// // // //   express.urlencoded({
// // // //     extended: true,
// // // //   })
// // // // );

// // // // /* API ROUTES */

// // // // app.use(
// // // //   "/api/auth",
// // // //   authRoutes
// // // // );

// // // // /* HEALTH CHECK */

// // // // app.get("/", (req, res) => {
// // // //   res.status(200).json({
// // // //     success: true,
// // // //     message:
// // // //       "BookClub API Running",
// // // //   });
// // // // });

// // // // /* 404 HANDLER */

// // // // app.use((req, res) => {
// // // //   res.status(404).json({
// // // //     success: false,
// // // //     message: "Route not found",
// // // //   });
// // // // });

// // // // /* GLOBAL ERROR HANDLER */

// // // // app.use(
// // // //   (err, req, res, next) => {
// // // //     console.error(err);

// // // //     res.status(500).json({
// // // //       success: false,
// // // //       message:
// // // //         "Internal Server Error",
// // // //     });
// // // //   }
// // // // );

// // // // module.exports = app;


// // // const express = require("express");
// // // const cors = require("cors");
// // // const helmet = require("helmet");
// // // const rateLimit = require("express-rate-limit");

// // // /* ROUTES */

// // // const authRoutes = require("./routes/authRoutes");
// // // const bookRoutes = require("./routes/bookRoutes");
// // // const categoryRoutes = require("./routes/categoryRoutes");
// // // const memberRoutes = require("./routes/memberRoutes");
// // // const libraryRoutes = require("./routes/libraryRoutes");
// // // const reviewRoutes = require("./routes/reviewRoutes");
// // // const dashboardRoutes = require("./routes/dashboardRoutes");

// // // const app = express();

// // // /* SECURITY */

// // // app.use(helmet());

// // // app.use(
// // //   cors({
// // //     origin: [
// // //       "http://localhost:3000",
// // //       "http://localhost:3001",
// // //     ],
// // //     credentials: true,
// // //   })
// // // );

// // // /* RATE LIMIT */

// // // const limiter = rateLimit({
// // //   windowMs: 15 * 60 * 1000,
// // //   max: 100,
// // // });

// // // app.use(limiter);

// // // /* BODY PARSER */

// // // app.use(express.json());

// // // app.use(
// // //   express.urlencoded({
// // //     extended: true,
// // //   })
// // // );

// // // /* API ROUTES */

// // // app.use("/api/auth", authRoutes);

// // // app.use("/api/books", bookRoutes);

// // // app.use(
// // //   "/api/categories",
// // //   categoryRoutes
// // // );

// // // app.use(
// // //   "/api/members",
// // //   memberRoutes
// // // );

// // // app.use(
// // //   "/api/libraries",
// // //   libraryRoutes
// // // );

// // // app.use(
// // //   "/api/reviews",
// // //   reviewRoutes
// // // );

// // // app.use(
// // //   "/api/dashboard",
// // //   dashboardRoutes
// // // );

// // // /* HEALTH CHECK */

// // // app.get("/", (req, res) => {
// // //   res.status(200).json({
// // //     success: true,
// // //     message:
// // //       "BookClub API Running",
// // //     version: "1.0.0",
// // //   });
// // // });

// // // /* 404 HANDLER */

// // // app.use((req, res) => {
// // //   res.status(404).json({
// // //     success: false,
// // //     message: "Route not found",
// // //   });
// // // });

// // // /* GLOBAL ERROR HANDLER */

// // // app.use(
// // //   (err, req, res, next) => {
// // //     console.error(err);

// // //     res.status(500).json({
// // //       success: false,
// // //       message:
// // //         err.message ||
// // //         "Internal Server Error",
// // //     });
// // //   }
// // // );

// // // module.exports = app;



// // const express = require("express");
// // const cors = require("cors");
// // const helmet = require("helmet");
// // const rateLimit = require("express-rate-limit");

// // /* ROUTES */

// // const authRoutes = require("./routes/authRoutes");
// // const bookRoutes = require("./routes/bookRoutes");

// // /* Uncomment only after creating these files */

// // // const categoryRoutes = require("./routes/categoryRoutes");
// // // const memberRoutes = require("./routes/memberRoutes");
// // // const libraryRoutes = require("./routes/libraryRoutes");
// // // const reviewRoutes = require("./routes/reviewRoutes");
// // // const dashboardRoutes = require("./routes/dashboardRoutes");

// // const app = express();

// // /* SECURITY */

// // app.use(helmet());

// // app.use(
// //   cors({
// //     origin: [
// //       "http://localhost:3000",
// //       "http://localhost:3001",
// //     ],
// //     credentials: true,
// //   })
// // );

// // /* RATE LIMIT */

// // app.use(
// //   rateLimit({
// //     windowMs: 15 * 60 * 1000,
// //     max: 100,
// //   })
// // );

// // /* BODY PARSER */

// // app.use(express.json());

// // app.use(
// //   express.urlencoded({
// //     extended: true,
// //   })
// // );

// // /* API ROUTES */

// // app.use("/api/auth", authRoutes);

// // app.use("/api/books", bookRoutes);

// // /*
// // app.use("/api/categories", categoryRoutes);
// // app.use("/api/members", memberRoutes);
// // app.use("/api/libraries", libraryRoutes);
// // app.use("/api/reviews", reviewRoutes);
// // app.use("/api/dashboard", dashboardRoutes);
// // */

// // /* HEALTH CHECK */

// // app.get("/", (req, res) => {
// //   res.status(200).json({
// //     success: true,
// //     message: "BookClub API Running",
// //     version: "1.0.0",
// //   });
// // });

// // /* 404 */

// // app.use((req, res) => {
// //   res.status(404).json({
// //     success: false,
// //     message: "Route not found",
// //   });
// // });

// // /* ERROR HANDLER */

// // app.use((err, req, res, next) => {
// //   console.error(err);

// //   res.status(500).json({
// //     success: false,
// //     message:
// //       err.message ||
// //       "Internal Server Error",
// //   });
// // });

// // module.exports = app;



// const express = require("express");
// const cors = require("cors");
// const helmet = require("helmet");
// const rateLimit = require("express-rate-limit");

// /* ROUTES */

// const authRoutes = require("./routes/authRoutes");
// const bookRoutes = require("./routes/bookRoutes");

// /*
//   Enable these after creating:
//   routes/categoryRoutes.js
//   routes/memberRoutes.js
//   routes/libraryRoutes.js
//   routes/reviewRoutes.js
//   routes/dashboardRoutes.js
// */

//  const categoryRoutes = require("./routes/categoryRoutes");
//  const memberRoutes = require("./routes/memberRoutes");
//  const libraryRoutes = require("./routes/libraryRoutes");
// const reviewRoutes = require("./routes/reviewRoutes");
// const dashboardRoutes = require("./routes/dashboardRoutes");

// const app = express();

// /* SECURITY */

// app.use(helmet());

// app.use(
//   cors({
//     origin: [
//       "http://localhost:3000",
//       "http://localhost:3001",
//     ],
//     credentials: true,
//   })
// );

// /* RATE LIMITING */

// app.use(
//   rateLimit({
//     windowMs: 15 * 60 * 1000,
//     max: 100,
//     standardHeaders: true,
//     legacyHeaders: false,
//   })
// );

// /* BODY PARSER */

// app.use(express.json({ limit: "10mb" }));

// app.use(
//   express.urlencoded({
//     extended: true,
//     limit: "10mb",
//   })
// );

// /* REQUEST LOGGER */

// app.use((req, res, next) => {
//   console.log(
//     `${req.method} ${req.originalUrl}`
//   );
//   next();
// });

// /* API ROUTES */

// app.use("/api/auth", authRoutes);

// app.use("/api/books", bookRoutes);

// app.use("/api/categories", categoryRoutes);
// app.use("/api/members", memberRoutes);
// app.use("/api/libraries", libraryRoutes);
// app.use("/api/reviews", reviewRoutes);

// app.use("/api/dashboard", dashboardRoutes);
// /*
// app.use("/api/categories", categoryRoutes);
// app.use("/api/members", memberRoutes);
// app.use("/api/libraries", libraryRoutes);
// app.use("/api/reviews", reviewRoutes);
// app.use("/api/dashboard", dashboardRoutes);
// */

// /* HEALTH CHECK */

// app.get("/", (req, res) => {
//   res.status(200).json({
//     success: true,
//     message: "BookClub API Running",
//     version: "1.0.0",
//     timestamp: new Date(),
//   });
// });

// /* API STATUS */

// app.get("/api/status", (req, res) => {
//   res.status(200).json({
//     success: true,
//     status: "online",
//   });
// });

// /* 404 HANDLER */

// app.use((req, res) => {
//   res.status(404).json({
//     success: false,
//     message: `Route ${req.originalUrl} not found`,
//   });
// });

// /* GLOBAL ERROR HANDLER */

// app.use((err, req, res, next) => {
//   console.error("ERROR:", err);

//   res.status(500).json({
//     success: false,
//     message:
//       err.message ||
//       "Internal Server Error",
//   });
// });

// module.exports = app;


const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const connectDB = require("./config/db");

const app = express();

/* =========================
   ROUTES
========================= */

const authRoutes = require("./routes/authRoutes");
const bookRoutes = require("./routes/bookRoutes");

const categoryRoutes = require("./routes/categoryRoutes");
const memberRoutes = require("./routes/memberRoutes");
const libraryRoutes = require("./routes/libraryRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const contentRoutes = require("./routes/contentRoutes");
const clubRoutes = require("./routes/clubRoutes");
const amazonRoutes = require("./routes/amazonRoutes");
const loanRoutes = require("./routes/loanRoutes");
const contactRoutes = require("./routes/contactRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const userRoutes = require("./routes/userRoutes");

/* =========================
   GLOBAL CONFIG
========================= */

const API_PREFIX = "/api";

/* =========================
   SECURITY MIDDLEWARE
========================= */

app.use(helmet());

app.use(
  cors({
    origin: (origin, callback) => {
      const allowedOrigins = (process.env.CORS_ORIGINS || "http://localhost:3000,http://localhost:3001")
        .split(",")
        .map((value) => value.trim())
        .filter(Boolean);
      const isVercelPreview =
        process.env.ALLOW_VERCEL_PREVIEWS === "true" &&
        /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin || "");

      if (!origin || allowedOrigins.includes(origin) || isVercelPreview) return callback(null, true);
      return callback(new Error("Origin is not allowed by CORS"));
    },
    credentials: true,
  })
);

/* =========================
   RATE LIMITER
========================= */

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: Number(process.env.API_RATE_LIMIT_MAX) || 1000,
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.path === "/api/status",
});

app.use(limiter);

/* =========================
   BODY PARSER
========================= */

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

/* =========================
   REQUEST LOGGER (enhanced)
========================= */

app.use((req, res, next) => {
  req.startTime = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - req.startTime;

    console.log(
      `${req.method} ${req.originalUrl} - ${res.statusCode} - ${duration}ms`
    );
  });

  next();
});

/* Connect lazily so serverless deployments reuse a cached MongoDB connection. */
app.use(`${API_PREFIX}`, async (req, res, next) => {
  if (req.path === "/status") return next();
  try {
    await connectDB();
    next();
  } catch (error) {
    next(error);
  }
});

/* =========================
   API ROUTES
========================= */

app.use(`${API_PREFIX}/auth`, authRoutes);
app.use(`${API_PREFIX}/books`, bookRoutes);

app.use(`${API_PREFIX}/categories`, categoryRoutes);
app.use(`${API_PREFIX}/members`, memberRoutes);
app.use(`${API_PREFIX}/libraries`, libraryRoutes);
app.use(`${API_PREFIX}/reviews`, reviewRoutes);

/* 🔥 NEW: Dashboard / Analytics */
app.use(`${API_PREFIX}/dashboard`, dashboardRoutes);
app.use(`${API_PREFIX}/content`, contentRoutes);
app.use(`${API_PREFIX}/clubs`, clubRoutes);
app.use(`${API_PREFIX}/amazon`, amazonRoutes);
app.use(`${API_PREFIX}/loans`, loanRoutes);
app.use(`${API_PREFIX}/contact`, contactRoutes);
app.use(`${API_PREFIX}/uploads`, uploadRoutes);
app.use(`${API_PREFIX}/users`, userRoutes);

/* =========================
   HEALTH CHECK
========================= */

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "BookClub API Running",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

/* =========================
   API STATUS
========================= */

app.get(`${API_PREFIX}/status`, (req, res) => {
  res.status(200).json({
    success: true,
    status: "online",
    uptime: process.uptime(),
  });
});

/* =========================
   404 HANDLER
========================= */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`,
  });
});

/* =========================
   GLOBAL ERROR HANDLER
========================= */

app.use((err, req, res, next) => {
  console.error("🔥 ERROR:", err);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

module.exports = app;
