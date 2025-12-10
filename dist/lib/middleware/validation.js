"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validationMiddleware = void 0;
const errors_1 = require("../errors");
const response_1 = require("../utils/response");
const validationMiddleware = (schema) => {
    return (req, res, next) => {
        try {
            // Validate all parts of the request
            const result = schema.safeParse({
                body: req.body,
                query: req.query,
                params: req.params,
            });
            if (!result.success) {
                const errors = result.error.issues.map((err) => ({
                    path: err.path.join("."),
                    message: err.message,
                }));
                throw new errors_1.ValidationError("Validation failed", errors);
            }
            // Replace request data with validated data
            const { body, query, params } = result.data;
            if (body !== undefined)
                req.body = body;
            if (query !== undefined)
                req.query = query;
            if (params !== undefined)
                req.params = params;
            next();
        }
        catch (error) {
            if (error instanceof errors_1.ValidationError) {
                (0, response_1.sendError)(res, error.code, error.message, error.statusCode, error.details);
                return;
            }
            (0, response_1.sendError)(res, "VALIDATION_ERROR", "Validation failed", 400);
        }
    };
};
exports.validationMiddleware = validationMiddleware;
//# sourceMappingURL=validation.js.map