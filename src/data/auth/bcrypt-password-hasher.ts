import "server-only";

import bcrypt from "bcrypt";
import CryptoJS from "crypto-js";

import type { IPasswordHasher } from "@/domain/interfaces/auth/password-hasher.interface";

const COST = 12;
const BCRYPT_HASH = /^\$2[aby]\$/;

const matchesLegacy = (plainText: string, stored: string, secret: string) => {
  try {
    const decrypted = CryptoJS.AES.decrypt(stored, secret).toString(
      CryptoJS.enc.Utf8,
    );
    return decrypted !== "" && decrypted === plainText;
  } catch {
    // Decrypting with the wrong secret yields invalid UTF-8, which throws.
    return false;
  }
};

/**
 * Hashes with bcrypt. Accounts made before bcrypt hold AES-encrypted passwords;
 * those still work and are reported as needing a rehash.
 */
export const createBcryptPasswordHasher = (
  legacySecret: string,
): IPasswordHasher => ({
  hash: (plainText) => bcrypt.hash(plainText, COST),

  check: async (plainText, stored) => {
    if (BCRYPT_HASH.test(stored)) {
      return {
        matches: await bcrypt.compare(plainText, stored),
        needsRehash: false,
      };
    }
    const matches = matchesLegacy(plainText, stored, legacySecret);
    return { matches, needsRehash: matches };
  },
});
