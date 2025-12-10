import * as bcrypt from "bcryptjs";

const BCRYPT_ROUNDS = parseInt(process.env.BCRYPT_ROUNDS || "12", 10);

/**
 * Password Utilities
 * Handles password hashing, verification, and strength validation
 */

/**
 * Hash password using bcryptjs
 * Uses 12 salt rounds for security (configurable via BCRYPT_ROUNDS env var)
 */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, BCRYPT_ROUNDS);
}

/**
 * Verify password against hash
 */
export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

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

export function validatePasswordStrength(
  password: string
): PasswordValidationResult {
  const feedback: string[] = [];
  let isValid = true;

  if (password.length < 8) {
    isValid = false;
    feedback.push("Password must be at least 8 characters long");
  }

  if (!/[A-Z]/.test(password)) {
    isValid = false;
    feedback.push("Password must contain at least one uppercase letter");
  }

  if (!/[a-z]/.test(password)) {
    isValid = false;
    feedback.push("Password must contain at least one lowercase letter");
  }

  if (!/[0-9]/.test(password)) {
    isValid = false;
    feedback.push("Password must contain at least one number");
  }

  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    isValid = false;
    feedback.push("Password must contain at least one special character");
  }

  return { isValid, feedback };
}

