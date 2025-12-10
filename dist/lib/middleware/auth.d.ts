import { NextFunction, Request, Response } from "express";
export declare const authMiddleware: (authRoles?: string[]) => (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=auth.d.ts.map