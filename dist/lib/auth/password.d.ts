/**
 * Password Utilities
 * Handles password hashing, verification, and strength validation
 */
/**
 * Hash password using bcryptjs
 * Uses 12 salt rounds for security (configurable via BCRYPT_ROUNDS env var)
 */
export declare function hashPassword(password: string): Promise<string>;
/**
 * Verify password against hash
 */
export declare function verifyPassword(password: string, hash: string): Promise<boolean>;
/**
 * Validate password strength
 * Requirements:
 * - Minimum 8 characters
 * - At least 1 uppercase letter
 * - At least 1 lowercase letter
 * - At least 1 number
 * - At least 1 special character
 */
export interface PasswordValidationResult {
    isValid: boolean;
    feedback: string[];
}
export declare function validatePasswordStrength(password: string): PasswordValidationResult;
//# sourceMappingURL=password.d.ts.map