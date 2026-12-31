import { z } from "zod";

import { container } from "@/di/container";
import { handleApi, parseBody, requireUser } from "@/server/api-handler";

const bodySchema = z.object({
  name: z.string().trim().min(1),
  image: z.url({ protocol: /^https$/ }).nullable(),
});

export const POST = (request: Request) =>
  handleApi(async () => {
    const user = await requireUser();
    const profile = await parseBody(request, bodySchema);

    return Response.json(await container.updateProfile(user.id, profile));
  });
