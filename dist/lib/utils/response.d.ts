import { Response } from "express";
/**
 * Standardized API Response Utilities
 * Ensures consistent response format across all endpoints
 */
export interface SuccessResponse<T> {
    success: true;
    data: T;
    message?: string;
    meta?: {
        pagination?: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
        [key: string]: any;
    };
}
export interface ErrorResponse {
    success: false;
    error: {
        code: string;
        message: string;
        details?: any[];
    };
}
/**
 * Send success response
 */
export declare function sendSuccess<T>(res: Response, data: T, message?: string, statusCode?: number, meta?: SuccessResponse<T>["meta"]): void;
/**
 * Send error response
 */
export declare function sendError(res: Response, code: string, message: string, statusCode?: number, details?: any[]): void;
//# sourceMappingURL=response.d.ts.map