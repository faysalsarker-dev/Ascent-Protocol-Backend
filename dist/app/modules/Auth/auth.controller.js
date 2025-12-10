"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const catchAsync_1 = __importDefault(require("../../common/catchAsync"));
const auth_service_1 = require("./auth.service");
const response_1 = require("../../../lib/utils/response");
/**
 * Register new user
 */
const register = (0, catchAsync_1.default)(async (req, res) => {
    const result = await auth_service_1.AuthService.register(req.body);
    (0, response_1.sendSuccess)(res, {
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
        user: result.user,
    }, "Registration successful. Please verify your email.");
});
/**
 * Login user
 */
const login = (0, catchAsync_1.default)(async (req, res) => {
    const result = await auth_service_1.AuthService.login(req.body);
    (0, response_1.sendSuccess)(res, {
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
        user: result.user,
    }, "Login successful");
});
/**
 * Refresh access token
 */
const refreshToken = (0, catchAsync_1.default)(async (req, res) => {
    const token = req.cookies.refreshToken || req.headers.authorization?.split(" ")[1];
    const result = await auth_service_1.AuthService.refreshToken(token);
    (0, response_1.sendSuccess)(res, {
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
    }, "Token refreshed successfully");
});
/**
 * Logout user
 */
/**
 * Logout from all devices
 */
/**
 * Get current user
 */
const getCurrentUser = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const result = await auth_service_1.AuthService.getCurrentUser(userId);
    (0, response_1.sendSuccess)(res, result);
});
/**
 * Change password
 */
const changePassword = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const result = await auth_service_1.AuthService.changePassword(userId, req.body);
    (0, response_1.sendSuccess)(res, null, result.message);
});
// AuthController.ts - Updated updateUser method
const updateUser = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const profileImage = req.file?.path;
    const data = {
        ...req.body,
        avatar: profileImage,
    };
    const result = await auth_service_1.AuthService.updateUser(userId, data);
    (0, response_1.sendSuccess)(res, result.user, result.message);
});
/**
 * Auth Controller
 * Handles HTTP requests and responses for authentication
 */
exports.AuthController = {
    register,
    login,
    refreshToken,
    getCurrentUser,
    changePassword,
    updateUser
};
//# sourceMappingURL=auth.controller.js.map