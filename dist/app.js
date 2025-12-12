"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
// import helmet from "helmet";
const routes_1 = __importDefault(require("./app/routes"));
const errorHandler_1 = require("./lib/middleware/errorHandler");
// import { seedData } from "./testDataSeed";
const app = (0, express_1.default)();
// Security middleware
// app.use(helmet());
// CORS configuration
app.use((0, cors_1.default)({
    origin: process.env.FRONTEND_URL
        ? [process.env.FRONTEND_URL, "http://localhost:3000", "http://localhost:5173", "https://ascent-protocal.vercel.app"]
        : ["http://localhost:3000", "http://localhost:5173", "http://192.168.0.127:3000", "https://ascent-protocal.vercel.app"],
    credentials: true,
}));
// Body parsing middleware
app.use(express_1.default.urlencoded({ extended: true }));
app.use((0, cookie_parser_1.default)());
app.use(express_1.default.json());
// Rate limiting (applied to all routes)
// app.use(rateLimitMiddleware);
// Request logging middleware
app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.path}`);
    next();
});
// Health check endpoint
app.get("/", async (req, res) => {
    // await seedData();
    res.status(200).json({
        success: true,
        message: "AURA Fitness API is running",
        version: "1.0.0",
    });
});
// API routes
app.use(routes_1.default);
// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: {
            code: "NOT_FOUND",
            message: `Route ${req.method} ${req.path} not found`,
        },
    });
});
// Global error handler (must be last)
app.use(errorHandler_1.errorHandler);
exports.default = app;
//# sourceMappingURL=app.js.map