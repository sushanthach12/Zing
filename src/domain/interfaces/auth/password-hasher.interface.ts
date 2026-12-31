export interface PasswordCheck {
  readonly matches: boolean;
  /** True when the password is right but stored in an outdated format. */
  readonly needsRehash: boolean;
}

/** Stores and checks passwords. */
export interface IPasswordHasher {
  hash(plainText: string): Promise<string>;
  check(plainText: string, stored: string): Promise<PasswordCheck>;
}
