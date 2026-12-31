import { z } from "zod";

const schema = z.object({
  NEXT_PUBLIC_APP_ID: z.string().trim().min(1),
  NEXT_PUBLIC_APP_KEY: z.string().trim().min(1),
  NEXT_PUBLIC_PUSHER_CLUSTER: z.string().trim().min(1).default("ap2"),
  NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET: z.string().min(1).default("g2gdb0xc"),
});

/**
 * Validated public environment. Each variable is written out in full because
 * Next only inlines literal `process.env.NEXT_PUBLIC_*` references.
 */
export const clientEnv = schema.parse({
  NEXT_PUBLIC_APP_ID: process.env.NEXT_PUBLIC_APP_ID,
  NEXT_PUBLIC_APP_KEY: process.env.NEXT_PUBLIC_APP_KEY,
  NEXT_PUBLIC_PUSHER_CLUSTER:
    process.env.NEXT_PUBLIC_PUSHER_CLUSTER || undefined,
  NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET:
    process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || undefined,
});
