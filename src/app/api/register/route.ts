import { z } from "zod";

import { container } from "@/di/container";
import { handleApi, parseBody, unwrap } from "@/server/api-handler";

const bodySchema = z.object({
  name: z.string().trim().min(1),
  email: z.email(),
  // bcrypt ignores everything past 72 bytes, so longer ones are refused.
  password: z
    .string()
    .min(1)
    .refine((value) => new TextEncoder().encode(value).length <= 72),
});

export const POST = (request: Request) =>
  handleApi(async () => {
    const input = await parseBody(request, bodySchema);
    const user = unwrap(await container.registerUser(input));

    return Response.json(user, { status: 201 });
  });
