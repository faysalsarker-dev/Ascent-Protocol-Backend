import { Request, Response } from "express";
import catchAsync from "../../common/catchAsync";
import { UserService } from "./user.service";
import { sendSuccess } from "../../../lib/utils/response";

/**
 * Get user profile
 */


/**
 * Update user profile
 */
const updateProfile = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;

console.log(req.body,'body');
console.log(req.file,'file');

  const result = await UserService.updateProfile(userId, req.body);
  sendSuccess(res, result, "Profile updated successfully");
});



/**
 * Get user achievements
 */


/**
 * User Controller
 * Handles HTTP requests and responses for user profile
 */
export const UserController = {
  updateProfile,

};
