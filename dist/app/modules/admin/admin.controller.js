"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateUser = exports.deleteUser = exports.getAllUsers = void 0;
const catchAsync_1 = __importDefault(require("../../common/catchAsync"));
const admin_service_1 = require("./admin.service");
const response_1 = require("../../../lib/utils/response");
exports.getAllUsers = (0, catchAsync_1.default)(async (req, res) => {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const search = typeof req.query.search === "string" ? req.query.search : "";
    const sort = typeof req.query.sort === "string" ? req.query.sort : "newest";
    const data = await (0, admin_service_1.getAllUsersService)({
        page,
        limit,
        search,
        sort,
    });
    return (0, response_1.sendSuccess)(res, data, "Users fetched");
});
exports.deleteUser = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.params.userId;
    if (!userId) {
        return (0, response_1.sendError)(res, "404", "User ID not found");
    }
    // userId is now guaranteed to be a string
    const deleted = await (0, admin_service_1.deleteUserService)(userId);
    return (0, response_1.sendSuccess)(res, deleted, "User deleted");
});
exports.updateUser = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.params.userId;
    if (!userId) {
        return (0, response_1.sendError)(res, "404", "User ID not found");
    }
    const updated = await (0, admin_service_1.updateUserService)(userId, req.body);
    return (0, response_1.sendSuccess)(res, updated, "User updated");
});
//# sourceMappingURL=admin.controller.js.map