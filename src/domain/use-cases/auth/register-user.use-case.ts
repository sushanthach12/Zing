import type { User } from "@/domain/entities/users/user";
import { conflictError, type DomainError } from "@/domain/errors/domain-error";
import type { IPasswordHasher } from "@/domain/interfaces/auth/password-hasher.interface";
import type { IUserAccountStore } from "@/domain/interfaces/users/user-repository.interface";
import { err, ok, type Result } from "@/domain/shared/result";

interface Dependencies {
  readonly accounts: IUserAccountStore;
  readonly hasher: IPasswordHasher;
}

/** Creates an email-and-password account. */
export const createRegisterUser =
  ({ accounts, hasher }: Dependencies) =>
  async (input: {
    readonly name: string;
    readonly email: string;
    readonly password: string;
  }): Promise<Result<User, DomainError>> => {
    if (await accounts.findWithPassword(input.email)) {
      return err(conflictError("User already exists"));
    }

    const user = await accounts.create({
      name: input.name,
      email: input.email,
      storedPassword: await hasher.hash(input.password),
    });

    return ok(user);
  };
