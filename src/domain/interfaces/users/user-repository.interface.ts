import type { User, UserWithPassword } from "@/domain/entities/users/user";

export interface IUserReader {
  findByEmail(email: string): Promise<User | null>;
  /** Everyone except the given user, newest first. */
  listOthers(userId: string): Promise<readonly User[]>;
}

export interface IUserProfileWriter {
  updateProfile(
    userId: string,
    profile: { readonly name: string; readonly image: string | null },
  ): Promise<User>;
}

export interface IUserAccountStore {
  findWithPassword(email: string): Promise<UserWithPassword | null>;
  create(account: {
    readonly name: string;
    readonly email: string;
    readonly storedPassword: string;
  }): Promise<User>;
  updatePassword(userId: string, storedPassword: string): Promise<void>;
}
