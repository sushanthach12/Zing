import {
  ConversationDetails,
  type ConversationDetailsProps,
} from "@/components/conversations/components/conversation-details";

interface DetailsPanelViewProps extends ConversationDetailsProps {
  readonly avatar: React.ReactNode;
  readonly title: string;
  readonly status: string;
}

/** Details beside the chat, on screens wide enough for a fourth column. */
export const DetailsPanelView = ({
  avatar,
  title,
  status,
  ...details
}: DetailsPanelViewProps) => (
  <aside
    aria-label="Chat details"
    className="hidden w-80 shrink-0 flex-col border-l xl:flex"
  >
    <div className="flex flex-col items-center px-5 pt-8 pb-6 text-center">
      {avatar}
      <h2 className="mt-3 text-lg leading-snug font-semibold wrap-anywhere">
        {title}
      </h2>
      <p className="text-muted-foreground text-sm">{status}</p>
    </div>
    <ConversationDetails {...details} />
  </aside>
);
