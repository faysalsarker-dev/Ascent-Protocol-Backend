import { Router } from "express";
import { deleteUser, getAllUsers, updateUser } from "./admin.controller";


const router = Router();


router.get("/users", getAllUsers);
router.delete("/users/:userId", deleteUser);
router.patch("/users/:userId", updateUser);


export default router;