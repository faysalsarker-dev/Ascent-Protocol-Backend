export interface AccessTokenPayload {
    userId: string;
    name: string;
    avatar: string;
    email: string;
    role: string;
    level: number;
}
export interface RefreshTokenPayload {
    userId: string;
    email: string;
    name: string;
    avatar: string;
    role: string;
    level: number;
}
/**
 * Generate access token (15 minutes expiry)
 * Contains: userId, email, role, level
 */
export declare function generateAccessToken(payload: AccessTokenPayload): string;
/**
 * Generate refresh token (7 days expiry)
 * Contains: userId, tokenId (for revocation)
 */
export declare function generateRefreshToken(payload: RefreshTokenPayload): string;
/**
 * Verify access token
 */
export declare function verifyAccessToken(token: string): AccessTokenPayload;
/**
 * Verify refresh token
 */
export declare function verifyRefreshToken(token: string): RefreshTokenPayload;
/**
 * Hash refresh token before storing in database
 * Uses SHA-256 for secure hashing
 */
export declare function hashToken(token: string): string;
/**
 * Decode token without verification (for debugging)
 */
export declare function decodeToken(token: string): any;
//# sourceMappingURL=jwt.d.ts.map