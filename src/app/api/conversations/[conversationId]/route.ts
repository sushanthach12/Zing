import { container } from "@/di/container";
import { handleApi, requireUser, unwrap } from "@/server/api-handler";

export const DELETE = (
  _request: Request,
  { params }: { params: Promise<{ conversationId: string }> },
) =>
  handleApi(async () => {
    const user = await requireUser();
    const { conversationId } = await params;
    unwrap(await container.deleteConversation(user.id, conversationId));

    return new Response(null, { status: 204 });
  });
