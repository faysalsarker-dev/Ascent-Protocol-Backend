import { Request, Response } from "express";
import catchAsync from "../../common/catchAsync";
import { AuthService } from "./auth.service";
import { sendSuccess, sendError } from "../../../lib/utils/response";

/**
 * Register new user
 */
const register = catchAsync(async (req: Request, res: Response) => {
  const result = await AuthService.register(req.body);
  sendSuccess(res, {
    accessToken: result.accessToken,
    refreshToken: result.refreshToken,
    user: result.user,
  }, "Registration successful. Please verify your email.");

});

/**
 * Login user
 */
const login = catchAsync(async (req: Request, res: Response) => {
  const result = await AuthService.login(req.body);



  sendSuccess(res, {
    accessToken: result.accessToken,
    refreshToken: result.refreshToken,
    user: result.user,
  }, "Login successful");
});

/**
 * Refresh access token
 */
 const refreshToken = catchAsync(async (req: Request, res: Response) => {

const token = req.cookies.refreshToken || req.headers.authorization?.split(" ")[1];

  const result = await AuthService.refreshToken(token);
   sendSuccess(res, {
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
const getCurrentUser = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const result = await AuthService.getCurrentUser(userId);
  sendSuccess(res, result);
});

/**
 * Change password
 */
const changePassword = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const result = await AuthService.changePassword(userId, req.body);
  sendSuccess(res, null, result.message);
});


// AuthController.ts - Updated updateUser method

const updateUser = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const profileImage = req.file?.path; 
  
  const data = {
    ...req.body,
    avatar: profileImage, 
  };  
  const result = await AuthService.updateUser(userId, data);
  sendSuccess(res, result.user, result.message);
});

/**
 * Auth Controller
 * Handles HTTP requests and responses for authentication
 */
export const AuthController = {
  register,
  login,
 refreshToken,
  getCurrentUser,
  changePassword,
  updateUser
};

