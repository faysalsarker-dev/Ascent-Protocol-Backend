"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.roleMiddleware = void 0;
const errors_1 = require("../errors");
const response_1 = require("../utils/response");
/**
 * Role-Based Access Control Middleware
 * Checks if user has required role(s)
 * Usage: roleMiddleware(['ADMIN'])
 */
const roleMiddleware = (allowedRoles) => {
    return (req, res, next) => {
        try {
            if (!req.user) {
                throw new errors_1.AuthorizationError("User not authenticated");
            }
            if (!allowedRoles.includes(req.user.role)) {
                throw new errors_1.AuthorizationError(`Access denied. Required role: ${allowedRoles.join(" or ")}`);
            }
            next();
        }
        catch (error) {
            if (error instanceof errors_1.AuthorizationError) {
                (0, response_1.sendError)(res, error.code, error.message, error.statusCode);
                return;
            }
            (0, response_1.sendError)(res, "AUTHORIZATION_ERROR", "Authorization failed", 403);
        }
    };
};
exports.roleMiddleware = roleMiddleware;
//# sourceMappingURL=role.js.map