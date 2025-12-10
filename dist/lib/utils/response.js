"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendSuccess = sendSuccess;
exports.sendError = sendError;
/**
 * Send success response
 */
function sendSuccess(res, data, message, statusCode = 200, meta) {
    const response = {
        success: true,
        data,
        ...(message && { message }),
        ...(meta && { meta }),
    };
    res.status(statusCode).json(response);
}
/**
 * Send error response
 */
function sendError(res, code, message, statusCode = 500, details) {
    const response = {
        success: false,
        error: {
            code,
            message,
            ...(details && { details }),
        },
    };
    res.status(statusCode).json(response);
}
//# sourceMappingURL=response.js.map