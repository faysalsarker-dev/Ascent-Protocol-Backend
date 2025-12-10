"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("./auth.controller");
const validation_1 = require("../../../lib/middleware/validation");
const rateLimit_1 = require("../../../lib/middleware/rateLimit");
const auth_1 = require("../../../lib/middleware/auth");
const schemas_1 = require("../../../lib/validation/schemas");
const multer_config_1 = require("../../config/multer.config");
const router = (0, express_1.Router)();
/**
 * POST /api/auth/register
 * Register a new user
 */
router.post("/register", rateLimit_1.authRateLimitMiddleware, 
// validationMiddleware(registerSchema),
auth_controller_1.AuthController.register);
/**
 * POST /api/auth/login
 * Login user and generate tokens
 */
router.post("/login", rateLimit_1.authRateLimitMiddleware, (0, validation_1.validationMiddleware)(schemas_1.loginSchema), auth_controller_1.AuthController.login);
/**
 * GET /api/auth/me
 * Get current user profile
 */
router.get("/me", (0, auth_1.authMiddleware)(), auth_controller_1.AuthController.getCurrentUser);
/**
 * POST /api/auth/change-password
 * Change user password
 */
router.patch("/change-password", (0, auth_1.authMiddleware)(), (0, validation_1.validationMiddleware)(schemas_1.changePasswordSchema), auth_controller_1.AuthController.changePassword);
router.patch("/update-my-profile", (0, auth_1.authMiddleware)(), multer_config_1.multerUpload.single("avatar"), auth_controller_1.AuthController.updateUser);
router.post("/refresh-token", rateLimit_1.authRateLimitMiddleware, auth_controller_1.AuthController.refreshToken);
exports.default = router;
//# sourceMappingURL=auth.routes.js.map