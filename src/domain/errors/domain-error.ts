export type DomainErrorCode =
  "VALIDATION" | "UNAUTHORIZED" | "NOT_FOUND" | "CONFLICT" | "NETWORK";

/** Expected failure whose `message` is always safe to show to the user. */
export class DomainError extends Error {
  constructor(
    readonly code: DomainErrorCode,
    message: string,
  ) {
    super(message);
    this.name = "DomainError";
  }
}

/** Input was missing or malformed. */
export const validationError = (message = "Missing required fields") =>
  new DomainError("VALIDATION", message);

/** No valid session, or the credentials were rejected. */
export const unauthorizedError = (message = "Unauthorized") =>
  new DomainError("UNAUTHORIZED", message);

/** Sent for a wrong email or password, so the form can tell it from an outage. */
export const INVALID_CREDENTIALS = "Invalid credentials";

/** The record does not exist, or the caller may not know that it does. */
export const notFoundError = (message = "Conversation not found") =>
  new DomainError("NOT_FOUND", message);

/** The record already exists. */
export const conflictError = (message: string) =>
  new DomainError("CONFLICT", message);

/** The request never reached the server, or the server failed. */
export const networkError = (
  message = "Something went wrong. Please try again.",
) => new DomainError("NETWORK", message);
