import { Request, Response } from 'express';
export declare const WorkoutPlanController: {
    createPlan: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getUserPlans: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getActivePlan: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getPlanById: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    updatePlan: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    activatePlan: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    deletePlan: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
};
//# sourceMappingURL=workout-plan.controller.d.ts.map