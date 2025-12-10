"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateAccessToken = generateAccessToken;
exports.generateRefreshToken = generateRefreshToken;
exports.verifyAccessToken = verifyAccessToken;
exports.verifyRefreshToken = verifyRefreshToken;
exports.hashToken = hashToken;
exports.decodeToken = decodeToken;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const crypto_1 = __importDefault(require("crypto"));
/**
 * JWT Token Utilities
 * Handles generation, verification, and hashing of JWT tokens
 */
const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET || "your-access-secret-key-change-in-production";
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || "your-refresh-secret-key-change-in-production";
const ACCESS_EXPIRY = (process.env.JWT_ACCESS_EXPIRY ?? "15m");
const REFRESH_EXPIRY = (process.env.JWT_REFRESH_EXPIRY ?? "7d");
/**
 * Generate access token (15 minutes expiry)
 * Contains: userId, email, role, level
 */
function generateAccessToken(payload) {
    return jsonwebtoken_1.default.sign(payload, ACCESS_SECRET, {
        expiresIn: ACCESS_EXPIRY,
    });
}
/**
 * Generate refresh token (7 days expiry)
 * Contains: userId, tokenId (for revocation)
 */
function generateRefreshToken(payload) {
    return jsonwebtoken_1.default.sign(payload, REFRESH_SECRET, {
        expiresIn: REFRESH_EXPIRY,
    });
}
/**
 * Verify access token
 */
function verifyAccessToken(token) {
    try {
        const decoded = jsonwebtoken_1.default.verify(token, ACCESS_SECRET);
        return decoded;
    }
    catch (error) {
        if (error instanceof jsonwebtoken_1.default.TokenExpiredError) {
            throw new Error("Access token expired");
        }
        if (error instanceof jsonwebtoken_1.default.JsonWebTokenError) {
            throw new Error("Invalid access token");
        }
        throw error;
    }
}
/**
 * Verify refresh token
 */
function verifyRefreshToken(token) {
    try {
        const decoded = jsonwebtoken_1.default.verify(token, REFRESH_SECRET);
        return decoded;
    }
    catch (error) {
        if (error instanceof jsonwebtoken_1.default.TokenExpiredError) {
            throw new Error("Refresh token expired");
        }
        if (error instanceof jsonwebtoken_1.default.JsonWebTokenError) {
            throw new Error("Invalid refresh token");
        }
        throw error;
    }
}
/**
 * Hash refresh token before storing in database
 * Uses SHA-256 for secure hashing
 */
function hashToken(token) {
    return crypto_1.default.createHash("sha256").update(token).digest("hex");
}
/**
 * Decode token without verification (for debugging)
 */
function decodeToken(token) {
    return jsonwebtoken_1.default.decode(token);
}
//# sourceMappingURL=jwt.js.map