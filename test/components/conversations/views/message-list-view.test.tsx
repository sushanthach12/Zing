import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";

import { MessageListView } from "@/components/conversations/views/message-list-view";
import { buildMessage, buildUser } from "@test/support/fakes/in-memory-chat";

const seenByBen = buildMessage({ seen: [buildUser("ana"), buildUser("ben")] });

const show = (currentUserId: string) =>
  render(
    <MessageListView
      messages={[seenByBen]}
      currentUserId={currentUserId}
      endRef={null}
      onOpenImage={() => {}}
    />,
  );

it("shows who has seen your last message", () => {
  show("ana");
  expect(screen.getByText("Seen by Ben")).toBeInTheDocument();
});

it("does not show receipts on someone else's message", () => {
  show("ben");
  expect(screen.getByText("Hello")).toBeInTheDocument();
  expect(screen.queryByText(/Seen by/)).not.toBeInTheDocument();
});
