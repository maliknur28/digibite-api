import express from "express";
import cors from "cors";
import authRoute from "./routes/authRoute.js";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import authenticate from "./middlewares/authenticate.js";
import authorize from "./middlewares/authorize.js";
import userRoute from "./routes/userRoute.js";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

// Get __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const limiter = rateLimit({
  legacyHeaders: false,
  standardHeaders: "draft-7",
  windowMs: 15 * 60 * 1000,
  limit: 100,
  message: "Terlalu banyak permintaan dari IP ini, silakan coba lagi nanti.",
});

// Middleware
app.use(
  express.json(),
  express.urlencoded({ extended: true }),
  cors(),
  helmet()
);

// Routes
app.use("/api/auth", authRoute);
app.use("/api/users", authenticate, authorize(["Admin"]), userRoute);

// Serve static files untuk uploads
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// Cek REST API
app.get("/", (req, res) => {
  res.json({ message: "REST API is running" });
});

export default app;
