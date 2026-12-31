import type { User } from "@/domain/entities/users/user";
import type { IUserProfileWriter } from "@/domain/interfaces/users/user-repository.interface";

/** Updates the signed-in user's name and photo. */
export const createUpdateProfile =
  ({ users }: { readonly users: IUserProfileWriter }) =>
  (
    userId: string,
    profile: { readonly name: string; readonly image: string | null },
  ): Promise<User> =>
    users.updateProfile(userId, profile);
