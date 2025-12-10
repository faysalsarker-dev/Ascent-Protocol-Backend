import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors";
/**
 * Global Error Handler Middleware
 * Catches all errors and returns standardized error responses
 * Logs errors with timestamp, user, and endpoint info
 */
export declare const errorHandler: (err: Error | AppError, req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=errorHandler.d.ts.map