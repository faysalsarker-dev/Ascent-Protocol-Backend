/**
 * Base error class for all application errors
 * Provides consistent error structure with status codes and error codes
 */
export class AppError extends Error {
  statusCode: number;
  code: string;
  isOperational: boolean;

  constructor(
    message: string,
    statusCode: number = 500,
    code: string = "INTERNAL_ERROR",
    isOperational: boolean = true
  ) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = isOperational;

    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Validation error for input validation failures
 */
export class ValidationError extends AppError {
  details?: any[] | undefined;

  constructor(message: string, details?: any[] | undefined) {
    super(message, 400, "VALIDATION_ERROR", true);
    this.details = details;
  }
}

/**
 * Authentication error for invalid credentials or missing tokens
 */
export class AuthenticationError extends AppError {
  constructor(message: string = "Authentication failed") {
    super(message, 401, "AUTHENTICATION_ERROR", true);
  }
}

/**
 * Authorization error for insufficient permissions
 */
export class AuthorizationError extends AppError {
  constructor(message: string = "Insufficient permissions") {
    super(message, 403, "AUTHORIZATION_ERROR", true);
  }
}

/**
 * Not found error for missing resources
 */
export class NotFoundError extends AppError {
  constructor(message: string = "Resource not found") {
    super(message, 404, "NOT_FOUND_ERROR", true);
  }
}

/**
 * Conflict error for duplicate resources or conflicting states
 */
export class ConflictError extends AppError {
  constructor(message: string = "Resource conflict", code?: string) {
    super(message, 409, code || "CONFLICT_ERROR", true);
  }
}

/**
 * Rate limit error for too many requests
 */
export class RateLimitError extends AppError {
  constructor(message: string = "Too many requests") {
    super(message, 429, "RATE_LIMIT_ERROR", true);
  }
}

