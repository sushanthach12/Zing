/** A person as other members may see them. Never carries the password. */
export interface User {
  readonly id: string;
  readonly name: string | null;
  readonly email: string | null;
  readonly image: string | null;
  readonly createdAt: Date;
}

/** Server-only pairing of a user with their stored password. */
export interface UserWithPassword {
  readonly user: User;
  readonly storedPassword: string | null;
}
