import { container } from "@/di/container";
import { handleApi, requireUser, unwrap } from "@/server/api-handler";

export const POST = (
  _request: Request,
  { params }: { params: Promise<{ conversationId: string }> },
) =>
  handleApi(async () => {
    const user = await requireUser();
    const { conversationId } = await params;
    unwrap(await container.markConversationSeen(user, conversationId));

    return new Response(null, { status: 204 });
  });
