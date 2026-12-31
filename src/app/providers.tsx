"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";

import { getQueryClient } from "@/lib/query-client";

/** Client-side context shared by every page. */
export const Providers = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={getQueryClient()}>
    {children}
    <Toaster position="top-center" richColors />
  </QueryClientProvider>
);
