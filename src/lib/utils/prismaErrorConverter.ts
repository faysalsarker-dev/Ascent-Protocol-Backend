import { Prisma } from "@prisma/client";
import {
  AppError,
  ConflictError,
  NotFoundError,
  ValidationError,
} from "../errors";

/**
 * Converts Prisma errors to meaningful AppError instances
 * Provides user-friendly error messages for the frontend
 */
export function handlePrismaError(error: unknown): never {
  // Check if it's already an AppError (from your business logic)
  if (error instanceof AppError) {
    throw error; // Re-throw as-is to preserve your custom errors
  }

  // Check if it's a Prisma error
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      case "P2002":
        // Unique constraint violation
        const target = (error.meta?.target as string[]) || [];
        const field = (target.length > 0 && target[0]) ? target[0] : "field";
        // Provide more specific messages/codes for common unique fields
        if ((field ?? "field").toLowerCase().includes("email")) {
          throw new ConflictError("Email already exists", "EMAIL_EXISTS");
        }
        if ((field ?? "field").toLowerCase().includes("username")) {
          throw new ConflictError("Username already exists", "USERNAME_EXISTS");
        }

        throw new ConflictError(
          `A record with this ${field} already exists. Please use a different ${field}.`
        );

      case "P2025":
        // Record not found
        throw new NotFoundError(
          error.meta?.cause as string || "The requested record was not found."
        );

      case "P2003":
        // Foreign key constraint violation
        throw new ValidationError(
          "Invalid reference. The related record does not exist."
        );

      case "P2014":
        // Required relation violation
        throw new ValidationError(
          "Required relation is missing. Please provide all required relationships."
        );

      case "P2000":
        // Value too long
        throw new ValidationError(
          `The provided value is too long for field: ${error.meta?.target || "unknown"}.`
        );

      case "P2001":
        // Record does not exist (filtered)
        throw new NotFoundError("The requested record does not exist.");

      case "P2011":
        // Null constraint violation
        throw new ValidationError(
          `Required field cannot be null: ${error.meta?.target || "unknown"}.`
        );

      case "P2012":
        // Missing required value
        throw new ValidationError(
          `Missing required value for field: ${error.meta?.target || "unknown"}.`
        );

      case "P2013":
        // Missing required argument
        throw new ValidationError(
          `Missing required argument: ${error.meta?.target || "unknown"}.`
        );

      case "P2015":
        // Related record not found
        throw new NotFoundError(
          "A related record was not found. Please check your references."
        );

      case "P2016":
        // Query interpretation error
        throw new ValidationError(
          "Invalid query. Please check your request parameters."
        );

      case "P2017":
        // Records for relation not connected
        throw new ValidationError(
          "Records are not properly connected. Please check your relationships."
        );

      case "P2018":
        // Required connected records not found
        throw new NotFoundError(
          "Required connected records were not found."
        );

      case "P2019":
        // Input error
        throw new ValidationError(
          `Invalid input: ${error.meta?.target || "unknown"}.`
        );

      case "P2020":
        // Value out of range
        throw new ValidationError(
          `Value out of range for field: ${error.meta?.target || "unknown"}.`
        );

      case "P2021":
        // Table does not exist
        throw new AppError(
          "Database table not found. Please contact support.",
          500,
          "INTERNAL_ERROR"
        );

      case "P2022":
        // Column does not exist
        throw new AppError(
          "Database column not found. Please contact support.",
          500,
          "INTERNAL_ERROR"
        );

      case "P2023":
        // Inconsistent column data
        throw new AppError(
          "Database data inconsistency detected. Please contact support.",
          500,
          "INTERNAL_ERROR"
        );

      case "P2024":
        // Connection timeout
        throw new AppError(
          "Database connection timeout. Please try again later.",
          503,
          "SERVICE_UNAVAILABLE"
        );

      case "P2026":
        // Unsupported feature
        throw new AppError(
          "This feature is not supported by the database.",
          501,
          "NOT_IMPLEMENTED"
        );

      case "P2027":
        // Multiple errors
        throw new ValidationError(
          "Multiple validation errors occurred. Please check your input."
        );

      default:
        throw new AppError(
          `Database error: ${error.message || "An unexpected database error occurred."}`,
          500,
          "INTERNAL_ERROR"
        );
    }
  }

  // Handle Prisma validation errors
  if (error instanceof Prisma.PrismaClientValidationError) {
    throw new ValidationError(
      `Invalid data provided: ${error.message.split("\n").pop() || "Please check your input."}`
    );
  }

  // Handle Prisma client initialization errors
  if (error instanceof Prisma.PrismaClientInitializationError) {
    throw new AppError(
      "Database connection failed. Please try again later.",
      503,
      "SERVICE_UNAVAILABLE"
    );
  }

  // Handle Prisma client unknown request errors
  if (error instanceof Prisma.PrismaClientUnknownRequestError) {
    throw new AppError(
      "An unexpected database error occurred. Please try again later.",
      500,
      "INTERNAL_ERROR"
    );
  }

  // If it's not a Prisma error, re-throw it
  throw error;
}

/**
 * Wraps a Prisma operation with error handling
 * Usage: await handlePrismaOperation(() => prisma.user.create({...}))
 */
export async function handlePrismaOperation<T>(
  operation: () => Promise<T>
): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    handlePrismaError(error); // This will always throw
    // TypeScript needs this for type safety, but it never executes
    throw new AppError("Unexpected error", 500, "INTERNAL_ERROR");
  }
}