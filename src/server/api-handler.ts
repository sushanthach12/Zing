import "server-only";

import type { z } from "zod";

import type { User } from "@/domain/entities/users/user";
import {
  DomainError,
  unauthorizedError,
  validationError,
  type DomainErrorCode,
} from "@/domain/errors/domain-error";
import type { Result } from "@/domain/shared/result";
import { logger } from "@/lib/logger";
import { getCurrentUser } from "@/server/session";

const STATUS: Record<DomainErrorCode, number> = {
  VALIDATION: 400,
  UNAUTHORIZED: 401,
  NOT_FOUND: 404,
  CONFLICT: 409,
  NETWORK: 500,
};

/** Turns thrown errors into plain-text responses; unexpected ones stay generic. */
export const handleApi = async (
  work: () => Promise<Response>,
): Promise<Response> => {
  try {
    return await work();
  } catch (error) {
    if (error instanceof DomainError) {
      return new Response(error.message, { status: STATUS[error.code] });
    }
    logger.error("Unhandled API error", { error });
    return new Response("Internal Server Error", { status: 500 });
  }
};

/** The signed-in user, or a 401. */
export const requireUser = async (): Promise<User> => {
  const user = await getCurrentUser();
  if (!user) throw unauthorizedError();
  return user;
};

/** Parses a JSON body, or fails with a 400. */
export const parseBody = async <T extends z.ZodType>(
  request: Request,
  schema: T,
): Promise<z.infer<T>> => {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) throw validationError();
  return parsed.data;
};

/** Returns the success value, or throws the expected failure. */
export const unwrap = <T>(result: Result<T, DomainError>): T => {
  if (!result.ok) throw result.error;
  return result.value;
};
