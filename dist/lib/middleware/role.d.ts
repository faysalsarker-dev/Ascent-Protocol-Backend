import { Response, NextFunction, Request } from "express";
/**
 * Role-Based Access Control Middleware
 * Checks if user has required role(s)
 * Usage: roleMiddleware(['ADMIN'])
 */
export declare const roleMiddleware: (allowedRoles: string[]) => (req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=role.d.ts.map