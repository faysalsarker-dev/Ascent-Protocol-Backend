import express, { Router } from "express";
import authRoutes from "../modules/Auth/auth.routes";
import usersRoutes from "../modules/Users/user.routes";

import workoutPlanRoutes from "../modules/Workout-plan/workout-plan.routes";
import workoutDayRoutes from "../modules/Workout-day/workout-day.routes";
import plannedExerciseRoutes from "../modules/Planned-exercise/planned-exercise.routes";
import workoutSessionRoutes from "../modules/Workout-session/workout-session.routes";
import exerciseSetRoutes from "../modules/Exercise-set/exercise-set.routes";
import systeamAi from "../modules/Ai-coach/ai-coach.routes";
import dashboardRoutes from "../modules/dashboard/dashboard.routes";
import adminRoutes from "../modules/admin/admin.routes";


const router = express.Router();

interface ModuleRoute {
  path: string;
  route: Router;
}

const moduleRoutes: ModuleRoute[] = [
  {
    path: "/api/auth",
    route: authRoutes,
  },
 
  {
    path: "/api/users",
    route: usersRoutes,
  },

  {
    path: "/api/workout-plans",
    route: workoutPlanRoutes,
  },
  {
    path: "/api/workout-days",
    route: workoutDayRoutes,
  },
  {
    path: "/api/planned-exercises",
    route: plannedExerciseRoutes,
  },
  {
    path: "/api/workout-sessions",
    route: workoutSessionRoutes,
  },
  {
    path: "/api/exercise-sets",
    route: exerciseSetRoutes,
  },
  {
    path: "/api/systeam-ai",
    route: systeamAi,
  },
  {
    path: "/api/dashboard",
    route: dashboardRoutes,
  },
  {
    path: "/api/admin",
    route: adminRoutes,
  },
];

moduleRoutes.forEach((route) => {
  router.use(route.path, route.route);
});

export default router;
