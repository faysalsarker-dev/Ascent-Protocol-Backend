import { Prisma } from "@prisma/client";
import { prisma } from "../../common/prisma";

export interface UserQuery {
  page?: string;
  limit?: string;
  search?: string;
  sort?: "newest" | "oldest" | string;
}



export const getAllUsersService = async ({
page = 1,
limit = 10,
search = "",
sort = "newest",
}: {
page?: number;
limit?: number;
search?: string;
sort?: string;
}) => {
const skip = (page - 1) * limit;


const where: Prisma.UserWhereInput = {
OR: [
{ name: { contains: search, mode: 'insensitive' } },
{ email: { contains: search, mode: 'insensitive' } },
],
};


const orderBy:Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[] = sort === "oldest" ? { createdAt: 'asc' } : { createdAt: 'desc' };


const users = await prisma.user.findMany({
where,
orderBy,
skip,
take: limit,
});


const total = await prisma.user.count({ where });


return { users, total, page, limit };
};

export const deleteUserService = async (userId: string) => {
  return await prisma.user.delete({ where: { id: userId } });
};

export const updateUserService = async (
  userId: string,
  payload: Record<string, any>
) => {
  return await prisma.user.update({ where: { id: userId }, data: payload });
};



