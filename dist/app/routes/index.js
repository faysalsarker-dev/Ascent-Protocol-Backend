"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_routes_1 = __importDefault(require("../modules/Auth/auth.routes"));
const user_routes_1 = __importDefault(require("../modules/Users/user.routes"));
const workout_plan_routes_1 = __importDefault(require("../modules/Workout-plan/workout-plan.routes"));
const workout_day_routes_1 = __importDefault(require("../modules/Workout-day/workout-day.routes"));
const planned_exercise_routes_1 = __importDefault(require("../modules/Planned-exercise/planned-exercise.routes"));
const workout_session_routes_1 = __importDefault(require("../modules/Workout-session/workout-session.routes"));
const exercise_set_routes_1 = __importDefault(require("../modules/Exercise-set/exercise-set.routes"));
const ai_coach_routes_1 = __importDefault(require("../modules/Ai-coach/ai-coach.routes"));
const dashboard_routes_1 = __importDefault(require("../modules/dashboard/dashboard.routes"));
const admin_routes_1 = __importDefault(require("../modules/admin/admin.routes"));
const router = express_1.default.Router();
const moduleRoutes = [
    {
        path: "/api/auth",
        route: auth_routes_1.default,
    },
    {
        path: "/api/users",
        route: user_routes_1.default,
    },
    {
        path: "/api/workout-plans",
        route: workout_plan_routes_1.default,
    },
    {
        path: "/api/workout-days",
        route: workout_day_routes_1.default,
    },
    {
        path: "/api/planned-exercises",
        route: planned_exercise_routes_1.default,
    },
    {
        path: "/api/workout-sessions",
        route: workout_session_routes_1.default,
    },
    {
        path: "/api/exercise-sets",
        route: exercise_set_routes_1.default,
    },
    {
        path: "/api/systeam-ai",
        route: ai_coach_routes_1.default,
    },
    {
        path: "/api/dashboard",
        route: dashboard_routes_1.default,
    },
    {
        path: "/api/admin",
        route: admin_routes_1.default,
    },
];
moduleRoutes.forEach((route) => {
    router.use(route.path, route.route);
});
exports.default = router;
//# sourceMappingURL=index.js.map