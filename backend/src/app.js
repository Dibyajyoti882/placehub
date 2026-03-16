import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import { corsOptions } from "./config/cors.js";
import router from "./routes/index.js";
import errorHandler from "./middleware/error.middleware.js";

const app = express();

// Middlewares
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));

// Health check
app.get("/", (req, res) => {
  res.json({ message: "API is running..." });
});

// Routes
app.use("/api", router);

// Error Handler (must be last)
app.use(errorHandler);

export default app;