import { authorTypes, commentTypes } from "../../../constants/Constants";
import type { CommentAuthorType } from "../../../lib/supabase/database.types";
import type { Comment } from "../../../types/api.types";
import { convertDate2Persian } from "../../../utils/Utils";

function TicketConversationChat({ comments }: { comments: Comment[] }) {
  return (
    <div className="w-full flex flex-col gap-2 max-h-100 overflow-y-auto">
      {comments.map((comment) => (
        <SingleConversationChat key={comment.id} comment={comment} />
      ))}
    </div>
  );
}

function SingleConversationChat({ comment }: { comment: Comment }) {
  const COMMENT_TYPE_CN: Record<CommentAuthorType, string> = {
    agent: `self-end ${
      comment.type === "internal_note"
        ? "bg-emerald-300/25 dark:bg-emerald-700/25 border border-dashed border-emerald-300 dark:border-emerald-700"
        : "bg-emerald-300 dark:bg-emerald-700"
    }`,
    customer: "bg-sky-300 dark:bg-sky-700 self-start",
  };

  const normalizedCreatedAt = convertDate2Persian(comment.created_at, true);

  return (
    <div
      className={`p-2 rounded-lg max-w-75 md:max-w-100 w-full ${COMMENT_TYPE_CN[comment.author_type]}`}
    >
      <span className="block text-gray-700 dark:text-gray-300 text-xs mb-1">
        {commentTypes[comment.type]} از {authorTypes[comment.author_type]}
      </span>
      <span>{comment.content}</span>
      <div className="flex justify-end">
        <span className="text-sm text-gray-700 dark:text-gray-300 mt-2">
          {normalizedCreatedAt}
        </span>
      </div>
    </div>
  );
}

export default TicketConversationChat;
