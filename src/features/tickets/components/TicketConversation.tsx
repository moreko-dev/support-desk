import { LuLoader } from "react-icons/lu";
import ErrorComponent from "../../../components/shared/ErrorComponent";
import Panel from "../../../components/ui/Panel";
import type { ResponsableTicket } from "../../../types/api.types";
import { useCommentByTicketId } from "../../comments/hooks/useComment";
import TicketConversationChat from "./TicketConversationChat";
import TicketConversationSender from "./TicketConversationSender";

function TicketConversation({ ticket }: { ticket: ResponsableTicket }) {
  const {
    data: comments,
    isLoading,
    isError,
    error,
  } = useCommentByTicketId(ticket.id);

  return (
    <Panel className="bg-gray-200! dark:bg-gray-800! border-none!">
      <h3 className="text-lg font-bold border-b border-gray-500 pb-2 mb-4">
        مکالمات شما با مشتری
      </h3>
      <div className="mb-4">
        {isLoading ? (
          <span className="w-full flex gap-2 items-center justify-center text-sm">
            <LuLoader className="animate-spin" />
            در حال بارگزاری...
          </span>
        ) : isError ? (
          <ErrorComponent error={error} />
        ) : !comments || comments.length === 0 ? (
          <span className="block text-center text-gray-700 dark:text-gray-300">
            مکالمه‌ای یافت نشد!
          </span>
        ) : (
          <TicketConversationChat comments={comments} />
        )}
      </div>

      <TicketConversationSender ticketId={ticket.id} />
    </Panel>
  );
}

export default TicketConversation;
