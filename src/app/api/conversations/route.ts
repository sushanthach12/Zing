import { z } from "zod";

import { container } from "@/di/container";
import {
  handleApi,
  parseBody,
  requireUser,
  unwrap,
} from "@/server/api-handler";

const objectId = z.string().regex(/^[a-f\d]{24}$/i);

const bodySchema = z.union([
  z.object({
    isGroup: z.literal(true),
    name: z.string(),
    memberIds: z.array(objectId),
  }),
  z.object({ userId: objectId }),
]);

export const POST = (request: Request) =>
  handleApi(async () => {
    const user = await requireUser();
    const input = await parseBody(request, bodySchema);

    const conversation =
      "userId" in input
        ? await container.openDirectConversation(user.id, input.userId)
        : unwrap(await container.createGroupConversation(user.id, input));

    return Response.json(conversation);
  });
