import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
// import helmet from "helmet";
import routes from "./app/routes";
import { errorHandler } from "./lib/middleware/errorHandler";
import { rateLimitMiddleware } from "./lib/middleware/rateLimit";
import { AppError } from "./lib/errors";
import { prisma } from "./lib/db/prisma";

// import { seedData } from "./testDataSeed";

const app = express();

// Security middleware
// app.use(helmet());

// CORS configuration
app.use(
  cors({
    origin: process.env.FRONTEND_URL
      ? [process.env.FRONTEND_URL, "http://localhost:3000", "http://localhost:5173" ,"https://ascent-protocal.vercel.app"]
      : ["http://localhost:3000", "http://localhost:5173","http://192.168.0.127:3000" , "https://ascent-protocal.vercel.app"],
    credentials: true,
  })
);

// Body parsing middleware
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.json());

// Rate limiting (applied to all routes)
// app.use(rateLimitMiddleware);

// Request logging middleware
app.use((req: Request, res: Response, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next();
});













// Health check endpoint
app.get("/", async (req: Request, res: Response) => {
    // await seedData();


  res.status(200).json({
    success: true,
    message: "AURA Fitness API is running",
    version: "1.0.0",
  });
});

// API routes
app.use(routes);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: {
      code: "NOT_FOUND",
      message: `Route ${req.method} ${req.path} not found`,
    },
  });
});



// Global error handler (must be last)
app.use(errorHandler);

export default app;
