import { Request, Response } from 'express';
export declare const ExerciseSetController: {
    addSet: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    addBulkSets: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getSessionSets: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getSessionSetsGrouped: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getSet: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    updateSet: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    deleteSet: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getExerciseHistory: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
    getPersonalRecords: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
};
//# sourceMappingURL=exercise-set.controller.d.ts.map