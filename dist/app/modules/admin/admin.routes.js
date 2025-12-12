"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const admin_controller_1 = require("./admin.controller");
const router = (0, express_1.Router)();
router.get("/users", admin_controller_1.getAllUsers);
router.delete("/users/:userId", admin_controller_1.deleteUser);
router.patch("/users/:userId", admin_controller_1.updateUser);
exports.default = router;
//# sourceMappingURL=admin.routes.js.map