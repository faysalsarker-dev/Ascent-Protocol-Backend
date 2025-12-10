import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError, ZodIssue } from "zod";
import { ValidationError } from "../errors";
import { sendError } from "../utils/response";

/**
 * Validation Middleware
 * Validates request body, query, and params using Zod schemas
 * Usage: validationMiddleware(schema)
 */

type RequestSchemaShape = {
  body?: unknown;
  query?: unknown;
  params?: unknown;
};

export const validationMiddleware = <T extends RequestSchemaShape>(schema: ZodSchema<T>) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      // Validate all parts of the request
      const result = schema.safeParse({
        body: req.body,
        query: req.query,
        params: req.params,
      });

      if (!result.success) {
        const errors = result.error.issues.map((err: ZodIssue) => ({
          path: err.path.join("."),
          message: err.message,
        }));

        throw new ValidationError("Validation failed", errors);
      }

      // Replace request data with validated data
      const { body, query, params } = result.data;
      if (body !== undefined) req.body = body;
      if (query !== undefined) req.query = query as any;
      if (params !== undefined) req.params = params as any;

      next();
    } catch (error) {
      if (error instanceof ValidationError) {
        sendError(res, error.code, error.message, error.statusCode, error.details);
        return;
      }
      sendError(res, "VALIDATION_ERROR", "Validation failed", 400);
    }
  };
};

