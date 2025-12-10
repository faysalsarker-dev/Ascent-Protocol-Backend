import { Request, Response } from 'express';
export declare const WorkoutSessionController: {
    startSession: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getSession: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getUserSessions: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    updateSession: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    completeSession: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    skipSession: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    deleteSession: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getCurrentSession: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getLastSession: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
};
//# sourceMappingURL=workout-session.controller.d.ts.map