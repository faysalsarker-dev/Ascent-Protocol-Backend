"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
dotenv_1.default.config({ path: path_1.default.join(process.cwd(), ".env") });
exports.default = {
    node_env: process.env.NODE_ENV || "development",
    port: process.env.PORT || 5000,
    database_url: process.env.DATABASE_URL,
    jwt_access_secret: process.env.JWT_ACCESS_SECRET || "change-me-in-production",
    jwt_refresh_secret: process.env.JWT_REFRESH_SECRET || "change-me-in-production",
    jwt_access_expiry: process.env.JWT_ACCESS_EXPIRY || "15m",
    jwt_refresh_expiry: process.env.JWT_REFRESH_EXPIRY || "7d",
    gemini_api_key: process.env.GEMINI_API_KEY,
    bcrypt_rounds: parseInt(process.env.BCRYPT_ROUNDS || "12", 10),
    rate_limit_window: parseInt(process.env.RATE_LIMIT_WINDOW || "15", 10),
    rate_limit_max_requests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || "100", 10),
    cookie_secret: process.env.COOKIE_SECRET || "change-me-in-production",
    frontend_url: process.env.FRONTEND_URL || "http://localhost:3000",
    config: {
        cloudinary: {
            cloudinary_cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "",
            cloudinary_api_key: process.env.CLOUDINARY_API_KEY || "",
            cloudinary_api_secret: process.env.CLOUDINARY_API_SECRET || "",
        },
    },
};
//# sourceMappingURL=index.js.map