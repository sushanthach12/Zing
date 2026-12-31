// @vitest-environment node
import CryptoJS from "crypto-js";
import { describe, expect, it } from "vitest";

import { createBcryptPasswordHasher } from "@/data/auth/bcrypt-password-hasher";
import type { UserWithPassword } from "@/domain/entities/users/user";
import type { IUserAccountStore } from "@/domain/interfaces/users/user-repository.interface";
import { createAuthenticateUser } from "@/domain/use-cases/auth/authenticate-user.use-case";
import { createRegisterUser } from "@/domain/use-cases/auth/register-user.use-case";
import { buildUser } from "@test/support/fakes/in-memory-chat";

const SECRET = "legacy-secret";

const setUp = (storedPassword: string | null = null, exists = true) => {
  let account: UserWithPassword | null = exists
    ? { user: buildUser("ana"), storedPassword }
    : null;
  let writes = 0;

  const accounts: IUserAccountStore = {
    findWithPassword: async () => account,
    create: async (input) => {
      account = {
        user: buildUser("ana"),
        storedPassword: input.storedPassword,
      };
      return account.user;
    },
    updatePassword: async (_userId, next) => {
      writes += 1;
      account = { user: buildUser("ana"), storedPassword: next };
    },
  };
  const hasher = createBcryptPasswordHasher(SECRET);

  return {
    authenticate: createAuthenticateUser({ accounts, hasher }),
    register: createRegisterUser({ accounts, hasher }),
    stored: () => account?.storedPassword,
    writes: () => writes,
  };
};

const legacy = (password: string) =>
  CryptoJS.AES.encrypt(password, SECRET).toString();

describe("accounts from before bcrypt", () => {
  it("can still sign in, and are moved to bcrypt exactly once", async () => {
    const app = setUp(legacy("open sesame"));

    expect((await app.authenticate("a", "open sesame")).ok).toBe(true);
    expect(app.stored()).toMatch(/^\$2b\$12\$/);

    expect((await app.authenticate("a", "open sesame")).ok).toBe(true);
    expect(app.writes()).toBe(1);
  });

  it("are left alone when the password is wrong", async () => {
    const app = setUp(legacy("open sesame"));

    expect((await app.authenticate("a", "guess")).ok).toBe(false);
    expect(app.writes()).toBe(0);
  });

  it("cannot be entered with an empty password when the data is unreadable", async () => {
    const app = setUp("not-a-real-ciphertext");

    expect((await app.authenticate("a", "")).ok).toBe(false);
  });
});

describe("new accounts", () => {
  it("are stored as bcrypt and can sign in", async () => {
    const app = setUp(null, false);

    await app.register({ name: "Ana", email: "a", password: "pw" });

    expect(app.stored()).toMatch(/^\$2b\$/);
    expect((await app.authenticate("a", "pw")).ok).toBe(true);
    expect((await app.authenticate("a", "PW")).ok).toBe(false);
  });

  it("cannot reuse an email", async () => {
    const result = await setUp().register({
      name: "Ana",
      email: "a",
      password: "pw",
    });

    expect(result).toMatchObject({
      ok: false,
      error: { code: "CONFLICT", message: "User already exists" },
    });
  });
});

it("rejects password sign-in for a Google account", async () => {
  expect((await setUp(null).authenticate("a", "anything")).ok).toBe(false);
});
