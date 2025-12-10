import { Router } from "express";
import { AuthController } from "./auth.controller";
import { validationMiddleware } from "../../../lib/middleware/validation";
import { authRateLimitMiddleware } from "../../../lib/middleware/rateLimit";
import { authMiddleware } from "../../../lib/middleware/auth";
import { registerSchema, loginSchema, changePasswordSchema } from "../../../lib/validation/schemas";
import { multerUpload } from "../../config/multer.config";

const router = Router();

/**
 * POST /api/auth/register
 * Register a new user
 */

router.post(
  "/register",
  authRateLimitMiddleware,
  // validationMiddleware(registerSchema),
  AuthController.register
);

/**
 * POST /api/auth/login
 * Login user and generate tokens
 */
router.post(
  "/login",
  authRateLimitMiddleware,
  validationMiddleware(loginSchema),
  AuthController.login
);






/**
 * GET /api/auth/me
 * Get current user profile
 */
router.get(
  "/me",
  authMiddleware(),
  AuthController.getCurrentUser
);

/**
 * POST /api/auth/change-password
 * Change user password
 */
router.patch(
  "/change-password",
  authMiddleware(),
  validationMiddleware(changePasswordSchema),
  AuthController.changePassword
);

router.patch(
  "/update-my-profile",
  authMiddleware(),
    multerUpload.single("avatar"),
    AuthController.updateUser
);




router.post(
  "/refresh-token",
  authRateLimitMiddleware,
  AuthController.refreshToken
);

export default router;

