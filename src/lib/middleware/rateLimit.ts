import rateLimit from "express-rate-limit";
import { RateLimitError } from "../errors";

/**
 * Rate Limiting Middleware
 * Prevents abuse by limiting requests per time window
 */

const RATE_LIMIT_WINDOW = parseInt(
  process.env.RATE_LIMIT_WINDOW || "15",
  10
); // minutes
const RATE_LIMIT_MAX_REQUESTS = parseInt(
  process.env.RATE_LIMIT_MAX_REQUESTS || "100",
  10
);

// General rate limiter (100 requests per 15 minutes)
export const rateLimitMiddleware = rateLimit({
  windowMs: RATE_LIMIT_WINDOW * 60 * 1000,
  max: RATE_LIMIT_MAX_REQUESTS,
  message: "Too many requests from this IP, please try again later",
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req: any, res: any) => {
    res.status(429).json({
      success: false,
      error: {
        code: "RATE_LIMIT_ERROR",
        message: "Too many requests, please try again later",
      },
    });
  },
});

// Strict rate limiter for auth endpoints (5 requests per 15 minutes)
export const authRateLimitMiddleware = rateLimit({
  windowMs: RATE_LIMIT_WINDOW * 60 * 1000,
  max: 5,
  message: "Too many authentication attempts, please try again later",
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req: any, res: any) => {
    res.status(429).json({
      success: false,
      error: {
        code: "RATE_LIMIT_ERROR",
        message: "Too many authentication attempts, please try again later",
      },
    });
  },
});

