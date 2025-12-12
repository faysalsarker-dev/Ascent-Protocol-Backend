import jwt, { JwtPayload } from "jsonwebtoken";
import crypto from "crypto";

/**
 * JWT Token Utilities
 * Handles generation, verification, and hashing of JWT tokens
 */

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET || "your-access-secret-key-change-in-production";
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || "your-refresh-secret-key-change-in-production";
// const ACCESS_EXPIRY = process.env.JWT_ACCESS_EXPIRY || "15m";
// const REFRESH_EXPIRY = process.env.JWT_REFRESH_EXPIRY || "7d";


type ExpiresIn = Exclude<jwt.SignOptions["expiresIn"], undefined>;

const ACCESS_EXPIRY: ExpiresIn = (process.env.JWT_ACCESS_EXPIRY ?? "15m") as ExpiresIn;

const REFRESH_EXPIRY: ExpiresIn = (process.env.JWT_REFRESH_EXPIRY ?? "7d") as ExpiresIn;


  


export interface AccessTokenPayload {
  userId: string;
   name:string;
    avatar:string;
  email: string;
  role: string;
  level: number;
}

export interface RefreshTokenPayload {
  userId: string;
  email: string;
    name:string;
    avatar:string;
  role: string;
  level: number;
}

/**
 * Generate access token (15 minutes expiry)
 * Contains: userId, email, role, level
 */
export function generateAccessToken(payload: AccessTokenPayload): string {
  return jwt.sign(payload, ACCESS_SECRET, {
    expiresIn: ACCESS_EXPIRY,
  });
}

/**
 * Generate refresh token (7 days expiry)
 * Contains: userId, tokenId (for revocation)
 */
export function generateRefreshToken(payload: RefreshTokenPayload): string {
  return jwt.sign(payload, REFRESH_SECRET, {
    expiresIn: REFRESH_EXPIRY,
  });
}

/**
 * Verify access token
 */
export function verifyAccessToken(token: string): AccessTokenPayload {
  try {
    const decoded = jwt.verify(token, ACCESS_SECRET) as AccessTokenPayload;
    return decoded;
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      throw new Error("Access token expired");
    }
    if (error instanceof jwt.JsonWebTokenError) {
      throw new Error("Invalid access token");
    }
    throw error;
  }
}

/**
 * Verify refresh token
 */
export function verifyRefreshToken(token: string): RefreshTokenPayload {
  try {
    const decoded = jwt.verify(token, REFRESH_SECRET) as RefreshTokenPayload;
    return decoded;
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      throw new Error("Refresh token expired");
    }
    if (error instanceof jwt.JsonWebTokenError) {
      throw new Error("Invalid refresh token");
    }
    throw error;
  }
}

/**
 * Hash refresh token before storing in database
 * Uses SHA-256 for secure hashing
 */
export function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}

/**
 * Decode token without verification (for debugging)
 */
export function decodeToken(token: string): any {
  return jwt.decode(token);
}

