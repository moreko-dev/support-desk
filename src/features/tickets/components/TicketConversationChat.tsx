import { LuLoader } from "react-icons/lu";
import { MdBlock } from "react-icons/md";
import { authorTypes, commentTypes } from "../../../constants/Constants";
import type {
  CommentAuthorType,
  CommentType,
} from "../../../lib/supabase/database.types";
import type { Attachment, ResponsableComment } from "../../../types/api.types";
import { convertDate2Persian, formatBytes } from "../../../utils/Utils";
import useAttachmentSignedUrl from "../../attachments/hooks/useAttachmentSignedUrl";

function TicketConversationChat({
  comments,
}: {
  comments: ResponsableComment[];
}) {
  return (
    <div className="w-full flex flex-col gap-2 max-h-100 overflow-y-auto">
      {comments.map((comment) => (
        <SingleConversationChat key={comment.id} comment={comment} />
      ))}
    </div>
  );
}

function SingleConversationChat({ comment }: { comment: ResponsableComment }) {
  const COMMENT_TYPE_CN: Record<CommentAuthorType, string> = {
    agent: `self-end ${
      comment.type === "internal_note"
        ? "bg-emerald-300/25 dark:bg-emerald-700/25 border border-dashed border-emerald-300 dark:border-emerald-700"
        : "bg-emerald-300 dark:bg-emerald-700"
    }`,
    customer: "bg-sky-300 dark:bg-sky-700 self-start",
  };

  const normalizedCreatedAt = convertDate2Persian(comment.created_at, true);

  const commentAttachments = comment.attachments.filter(
    (item) => item.comment_id === comment.id,
  );

  return (
    <div
      className={`p-2 rounded-lg max-w-75 md:max-w-100 w-full ${COMMENT_TYPE_CN[comment.author_type as CommentAuthorType]}`}
    >
      <span className="block text-gray-700 dark:text-gray-300 text-xs mb-1">
        {commentTypes[comment.type as CommentType]} از{" "}
        {authorTypes[comment.author_type as CommentAuthorType]}
      </span>
      {commentAttachments.length !== 0 && (
        <div className="flex gap-2 mb-2 flex-row-reverse flex-wrap">
          {commentAttachments.map((item) => (
            <AttachmentItem key={item.id} attachment={item} />
          ))}
        </div>
      )}
      <span>{comment.content}</span>
      <div className="flex justify-end">
        <span className="text-sm text-gray-700 dark:text-gray-300 mt-2">
          {normalizedCreatedAt}
        </span>
      </div>
    </div>
  );
}

function AttachmentItem({ attachment }: { attachment: Attachment }) {
  const {
    data: signedUrl,
    isLoading,
    isError,
  } = useAttachmentSignedUrl(attachment.file_path);

  return (
    <div className="w-50 rounded">
      {isLoading ? (
        <div className="grid place-items-center">
          <LuLoader className="animate-spin" />
        </div>
      ) : isError ? (
        <div className="grid place-items-center">
          <MdBlock className="text-red-500" />
        </div>
      ) : (
        <div className="flex flex-col gap-2 p-2 rounded bg-gray-200 dark:bg-gray-800" dir="ltr">
          <a
            href={signedUrl}
            className="text-amber-500 font-bold truncate"
            target="_blank"
          >
            {attachment.file_name}
          </a>
          <span className="text-sm text-gray-500 block truncate">
            {formatBytes(attachment.file_size)} | {attachment.mime_type}
          </span>
        </div>
      )}
    </div>
  );
}

export default TicketConversationChat;
