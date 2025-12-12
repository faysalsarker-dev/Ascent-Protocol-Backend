"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateUserService = exports.deleteUserService = exports.getAllUsersService = void 0;
const prisma_1 = require("../../common/prisma");
const getAllUsersService = async ({ page = 1, limit = 10, search = "", sort = "newest", }) => {
    const skip = (page - 1) * limit;
    const where = {
        OR: [
            { name: { contains: search, mode: 'insensitive' } },
            { email: { contains: search, mode: 'insensitive' } },
        ],
    };
    const orderBy = sort === "oldest" ? { createdAt: 'asc' } : { createdAt: 'desc' };
    const users = await prisma_1.prisma.user.findMany({
        where,
        orderBy,
        skip,
        take: limit,
    });
    const total = await prisma_1.prisma.user.count({ where });
    return { users, total, page, limit };
};
exports.getAllUsersService = getAllUsersService;
const deleteUserService = async (userId) => {
    return await prisma_1.prisma.user.delete({ where: { id: userId } });
};
exports.deleteUserService = deleteUserService;
const updateUserService = async (userId, payload) => {
    return await prisma_1.prisma.user.update({ where: { id: userId }, data: payload });
};
exports.updateUserService = updateUserService;
//# sourceMappingURL=admin.service.js.map