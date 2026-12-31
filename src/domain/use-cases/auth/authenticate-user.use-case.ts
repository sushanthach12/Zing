import type { User } from "@/domain/entities/users/user";
import {
  INVALID_CREDENTIALS,
  unauthorizedError,
  type DomainError,
} from "@/domain/errors/domain-error";
import type { IPasswordHasher } from "@/domain/interfaces/auth/password-hasher.interface";
import type { IUserAccountStore } from "@/domain/interfaces/users/user-repository.interface";
import { err, ok, type Result } from "@/domain/shared/result";

interface Dependencies {
  readonly accounts: IUserAccountStore;
  readonly hasher: IPasswordHasher;
}

/**
 * Checks an email and password. Every failure reads the same to the caller.
 * A correct password in an outdated format is re-saved as a current hash.
 */
export const createAuthenticateUser =
  ({ accounts, hasher }: Dependencies) =>
  async (
    email: string,
    password: string,
  ): Promise<Result<User, DomainError>> => {
    const rejected = err(unauthorizedError(INVALID_CREDENTIALS));
    const account = await accounts.findWithPassword(email);

    // Accounts created through Google have no password.
    if (!account?.storedPassword) return rejected;

    const { matches, needsRehash } = await hasher.check(
      password,
      account.storedPassword,
    );
    if (!matches) return rejected;

    if (needsRehash) {
      await accounts.updatePassword(
        account.user.id,
        await hasher.hash(password),
      );
    }

    return ok(account.user);
  };
