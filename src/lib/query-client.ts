import { isServer, MutationCache, QueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { DomainError } from "@/domain/errors/domain-error";

const createQueryClient = () =>
  new QueryClient({
    // Every failed action is reported here, so no caller can forget to.
    mutationCache: new MutationCache({
      onError: (error) =>
        toast.error(
          error instanceof DomainError
            ? error.message
            : "Something went wrong. Please try again.",
        ),
    }),
  });

let browserClient: QueryClient | undefined;

/** A new client per server request; one shared client in the browser. */
export const getQueryClient = (): QueryClient =>
  isServer ? createQueryClient() : (browserClient ??= createQueryClient());
