import { Router } from "express";
import { UserController } from "./user.controller";
import { validationMiddleware } from "../../../lib/middleware/validation";
import { authMiddleware } from "../../../lib/middleware/auth";
import { updateProfileSchema } from "../../../lib/validation/schemas";
import { multerUpload } from "../../config/multer.config";

const router = Router();

router.use(authMiddleware);

/**
 * GET /api/users/profile
 * Get current user profile with stats
 */
// router.get(
//   "/profile",
//   UserController.getProfile
// );

/**
 * PUT /api/users/profile
 * Update user profile
 */
router.put(
  "/update-my-profile",
  // multerUpload.single("file"),
  // validationMiddleware(updateProfileSchema),
  UserController.updateProfile
);

/**
 * GET /api/users/stats
 * Get detailed statistics
 */
// router.get(
//   "/stats",
//   UserController.getStats
// );

/**
 * GET /api/users/achievements
 * Get user achievements
 */
// router.get(
//   "/achievements",
//   UserController.getAchievements
// );

export default router;

