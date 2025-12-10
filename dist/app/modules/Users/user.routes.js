"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_controller_1 = require("./user.controller");
const auth_1 = require("../../../lib/middleware/auth");
const router = (0, express_1.Router)();
router.use(auth_1.authMiddleware);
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
router.put("/update-my-profile", 
// multerUpload.single("file"),
// validationMiddleware(updateProfileSchema),
user_controller_1.UserController.updateProfile);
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
exports.default = router;
//# sourceMappingURL=user.routes.js.map