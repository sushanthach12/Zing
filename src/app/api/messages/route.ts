import { z } from "zod";

import { container } from "@/di/container";
import {
  handleApi,
  parseBody,
  requireUser,
  unwrap,
} from "@/server/api-handler";

const bodySchema = z.object({
  conversationId: z.string().min(1),
  message: z.string().optional(),
  image: z.url({ protocol: /^https$/ }).optional(),
});

export const POST = (request: Request) =>
  handleApi(async () => {
    const user = await requireUser();
    const { conversationId, message, image } = await parseBody(
      request,
      bodySchema,
    );

    return Response.json(
      unwrap(
        await container.sendMessage(user.id, {
          conversationId,
          body: message ?? null,
          image: image ?? null,
        }),
      ),
    );
  });
