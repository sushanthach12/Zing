import { z } from "zod";

import { pusherServer } from "@/data/realtime/pusher-server";
import { validationError } from "@/domain/errors/domain-error";
import { PRESENCE_CHANNEL } from "@/domain/interfaces/realtime/realtime-events";
import { handleApi, requireUser } from "@/server/api-handler";

const bodySchema = z.object({
  socket_id: z.string().regex(/^\d+\.\d+$/),
  channel_name: z.literal(PRESENCE_CHANNEL),
});

/** Lets a signed-in user join the "who is online" channel. */
export const POST = (request: Request) =>
  handleApi(async () => {
    const user = await requireUser();

    // pusher-js posts this one as a form, not as JSON.
    const form = Object.fromEntries(await request.formData());
    const parsed = bodySchema.safeParse(form);
    if (!parsed.success) throw validationError("Invalid channel");

    return Response.json(
      pusherServer.authorizeChannel(
        parsed.data.socket_id,
        parsed.data.channel_name,
        { user_id: user.email ?? user.id },
      ),
    );
  });
