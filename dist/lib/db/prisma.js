"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prisma = void 0;
const client_1 = require("@prisma/client");
exports.prisma = new client_1.PrismaClient();
// src/lib/prisma.ts
// import { PrismaClient } from '@prisma/client';
// // 1. Define a function to initialize the client
// const prismaClientSingleton = () => {
//   return new PrismaClient();
// };
// // 2. Define a global type to attach the client to
// // This prevents the Prisma Client from being re-initialized 
// // unnecessarily during development hot-reloads.
// declare global {
//   // Use 'var' to allow assignment to the global scope
//   var prisma: undefined | ReturnType<typeof prismaClientSingleton>;
// }
// // 3. Get the existing global instance or create a new one
// const prisma = globalThis.prisma ?? prismaClientSingleton();
// // 4. Only attach the client to the global object in development
// // This prevents memory leaks in development, but in production (Vercel), 
// // it ensures the one instance tied to the serverless function's process is reused.
// if (process.env.NODE_ENV !== 'production') {
//   globalThis.prisma = prisma;
// }
// // 5. Export the single instance
// export { prisma };
//# sourceMappingURL=prisma.js.map