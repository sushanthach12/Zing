import {
  conflictError,
  DomainError,
  networkError,
  notFoundError,
  unauthorizedError,
  validationError,
} from "@/domain/errors/domain-error";

const TIMEOUT_MS = 15_000;

/** The API answers expected failures with a short, user-safe text body. */
const toDomainError = async (response: Response): Promise<DomainError> => {
  if (response.status >= 500) return networkError();

  const message = (await response.text()) || undefined;

  switch (response.status) {
    case 400:
      return validationError(message);
    case 401:
      return unauthorizedError(message);
    case 404:
      return notFoundError(message);
    case 409:
      return conflictError(message ?? "Already exists");
    default:
      return networkError();
  }
};

/**
 * Sends a JSON request and returns the parsed body, or `undefined` when empty.
 * Throws a `DomainError` for error statuses, which `fetch` alone does not do.
 */
export const requestJson = async (
  method: "POST" | "DELETE",
  path: string,
  body?: unknown,
): Promise<unknown> => {
  try {
    const response = await fetch(path, {
      method,
      credentials: "same-origin",
      signal: AbortSignal.timeout(TIMEOUT_MS),
      ...(body !== undefined && {
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }),
    });

    if (!response.ok) throw await toDomainError(response);

    const text = await response.text();
    return text ? JSON.parse(text) : undefined;
  } catch (error) {
    if (error instanceof DomainError) throw error;
    throw networkError();
  }
};
