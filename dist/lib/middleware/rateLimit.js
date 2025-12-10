"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRateLimitMiddleware = exports.rateLimitMiddleware = void 0;
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
/**
 * Rate Limiting Middleware
 * Prevents abuse by limiting requests per time window
 */
const RATE_LIMIT_WINDOW = parseInt(process.env.RATE_LIMIT_WINDOW || "15", 10); // minutes
const RATE_LIMIT_MAX_REQUESTS = parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || "100", 10);
// General rate limiter (100 requests per 15 minutes)
exports.rateLimitMiddleware = (0, express_rate_limit_1.default)({
    windowMs: RATE_LIMIT_WINDOW * 60 * 1000,
    max: RATE_LIMIT_MAX_REQUESTS,
    message: "Too many requests from this IP, please try again later",
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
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
exports.authRateLimitMiddleware = (0, express_rate_limit_1.default)({
    windowMs: RATE_LIMIT_WINDOW * 60 * 1000,
    max: 5,
    message: "Too many authentication attempts, please try again later",
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
        res.status(429).json({
            success: false,
            error: {
                code: "RATE_LIMIT_ERROR",
                message: "Too many authentication attempts, please try again later",
            },
        });
    },
});
//# sourceMappingURL=rateLimit.js.map