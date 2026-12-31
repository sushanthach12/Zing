import type { User } from "@/domain/entities/users/user";

/** Columns that may leave the database. `hashedPassword` is deliberately absent. */
export const USER_SELECT = {
  id: true,
  name: true,
  email: true,
  image: true,
  createdAt: true,
} as const;

/** Copies only the public fields, so extra columns can never pass through. */
export const toUser = (row: User): User => ({
  id: row.id,
  name: row.name,
  email: row.email,
  image: row.image,
  createdAt: row.createdAt,
});
