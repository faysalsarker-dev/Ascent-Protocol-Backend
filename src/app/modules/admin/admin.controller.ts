import { Request, Response } from "express";
import catchAsync from "../../common/catchAsync";
import { deleteUserService, getAllUsersService, updateUserService } from "./admin.service";
import { sendError, sendSuccess } from "../../../lib/utils/response";

export const getAllUsers = catchAsync(
  async (req: Request<{}, {}, {}, Record<string, any>>, res: Response) => {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const search = typeof req.query.search === "string" ? req.query.search : "";
    const sort = typeof req.query.sort === "string" ? req.query.sort : "newest";

    const data = await getAllUsersService({
      page,
      limit,
      search,
      sort,
    });

    return sendSuccess(res,data, "Users fetched");
  }
);


export const deleteUser = catchAsync(async (req: Request, res: Response) => {
  const userId = req.params.userId;

  if (!userId) {
    return sendError(res, "404", "User ID not found");
  }

  // userId is now guaranteed to be a string
  const deleted = await deleteUserService(userId);
  return sendSuccess(res,deleted, "User deleted");
});


export const updateUser = catchAsync(async (req: Request, res: Response) => {
  const  userId  = req.params.userId;
  if (!userId) {
    return sendError(res, "404", "User ID not found");
  }

  const updated = await updateUserService(userId, req.body);
  return sendSuccess(res,updated ,"User updated" );
});
