/**
 * Converts Prisma errors to meaningful AppError instances
 * Provides user-friendly error messages for the frontend
 */
export declare function handlePrismaError(error: unknown): never;
/**
 * Wraps a Prisma operation with error handling
 * Usage: await handlePrismaOperation(() => prisma.user.create({...}))
 */
export declare function handlePrismaOperation<T>(operation: () => Promise<T>): Promise<T>;
//# sourceMappingURL=prismaErrorConverter.d.ts.map