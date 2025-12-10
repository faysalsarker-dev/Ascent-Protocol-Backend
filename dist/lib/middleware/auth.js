"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = void 0;
const errors_1 = require("../errors");
const jwt_1 = require("../auth/jwt");
const response_1 = require("../utils/response");
const authMiddleware = (authRoles) => async (req, res, next) => {
    try {
        const token = req.cookies.accessToken || req.headers.authorization?.split(" ")[1];
        if (!token) {
            throw new errors_1.AuthenticationError("Access token missing");
        }
        try {
            const decoded = (0, jwt_1.verifyAccessToken)(token);
            if (authRoles && !authRoles.includes(decoded.role)) {
                throw new errors_1.AuthenticationError("Insufficient permissions");
            }
            req.user = decoded;
            next();
        }
        catch (error) {
            if (error instanceof Error && error.message.includes("expired")) {
                throw new errors_1.AuthenticationError("Access token expired");
            }
            throw new errors_1.AuthenticationError("Invalid access token");
        }
    }
    catch (error) {
        if (error instanceof errors_1.AuthenticationError) {
            (0, response_1.sendError)(res, error.code, error.message, error.statusCode);
            return;
        }
        (0, response_1.sendError)(res, "AUTHENTICATION_ERROR", "Authentication failed", 401);
    }
};
exports.authMiddleware = authMiddleware;
//# sourceMappingURL=auth.js.map