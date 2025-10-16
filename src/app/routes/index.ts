import express, { Router } from 'express';


const router = express.Router();

interface ModuleRoute {
    path: string;
    route: Router;
}

const moduleRoutes: ModuleRoute = [
    // {
    //     path: '/user',
    //     route:
    // },

];


moduleRoutes.forEach((route) => {
    router.use(route.path, route.route)
})


export default router;