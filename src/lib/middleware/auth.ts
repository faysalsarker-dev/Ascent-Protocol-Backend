


import { NextFunction, Request, Response } from "express";

import { JwtPayload } from "jsonwebtoken";
import { AuthenticationError } from "../errors";
import { verifyAccessToken } from "../auth/jwt";
import { sendError } from "../utils/response";



export const authMiddleware =
  (authRoles?: string[]) =>
  async (req: Request, res: Response, next: NextFunction) => {

    try {
 const token = req.cookies.accessToken || req.headers.authorization?.split(" ")[1];



    if (!token) {
      throw new AuthenticationError("Access token missing");
    }

    try {
      const decoded = verifyAccessToken(token);
      if (authRoles && !authRoles.includes(decoded.role)) {
        throw new AuthenticationError("Insufficient permissions");
      }


      req.user = decoded;
      next();
    } catch (error) {
      if (error instanceof Error && error.message.includes("expired")) {
        throw new AuthenticationError("Access token expired");
      }
      throw new AuthenticationError("Invalid access token");
    }
  } catch (error) {
    if (error instanceof AuthenticationError) {
      sendError(res, error.code, error.message, error.statusCode);
      return;
    }
    sendError(res, "AUTHENTICATION_ERROR", "Authentication failed", 401);
  }
  };