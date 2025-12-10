"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const catchAsync_1 = __importDefault(require("../../common/catchAsync"));
const user_service_1 = require("./user.service");
const response_1 = require("../../../lib/utils/response");
/**
 * Get user profile
 */
/**
 * Update user profile
 */
const updateProfile = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    console.log(req.body, 'body');
    console.log(req.file, 'file');
    const result = await user_service_1.UserService.updateProfile(userId, req.body);
    (0, response_1.sendSuccess)(res, result, "Profile updated successfully");
});
/**
 * Get user achievements
 */
/**
 * User Controller
 * Handles HTTP requests and responses for user profile
 */
exports.UserController = {
    updateProfile,
};
//# sourceMappingURL=user.controller.js.map