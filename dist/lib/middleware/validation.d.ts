import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";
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
export declare const validationMiddleware: <T extends RequestSchemaShape>(schema: ZodSchema<T>) => (req: Request, res: Response, next: NextFunction) => void;
export {};
//# sourceMappingURL=validation.d.ts.map