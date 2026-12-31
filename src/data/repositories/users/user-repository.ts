import "server-only";

import type { PrismaClient } from "@prisma/client";

import { toUser, USER_SELECT } from "@/data/mappers/users/user.mapper";
import type {
  IUserAccountStore,
  IUserProfileWriter,
  IUserReader,
} from "@/domain/interfaces/users/user-repository.interface";

/** Users stored in MongoDB through Prisma. */
export const createUserRepository = (
  prisma: PrismaClient,
): IUserReader & IUserProfileWriter & IUserAccountStore => ({
  findByEmail: (email) =>
    prisma.user.findUnique({ where: { email }, select: USER_SELECT }),

  listOthers: (userId) =>
    prisma.user.findMany({
      where: { NOT: { id: userId } },
      orderBy: { createdAt: "desc" },
      select: USER_SELECT,
    }),

  updateProfile: (userId, profile) =>
    prisma.user.update({
      where: { id: userId },
      data: profile,
      select: USER_SELECT,
    }),

  findWithPassword: async (email) => {
    const row = await prisma.user.findUnique({ where: { email } });
    return row && { user: toUser(row), storedPassword: row.hashedPassword };
  },

  create: ({ name, email, storedPassword }) =>
    prisma.user.create({
      data: { name, email, hashedPassword: storedPassword },
      select: USER_SELECT,
    }),

  updatePassword: async (userId, storedPassword) => {
    await prisma.user.update({
      where: { id: userId },
      data: { hashedPassword: storedPassword },
    });
  },
});
