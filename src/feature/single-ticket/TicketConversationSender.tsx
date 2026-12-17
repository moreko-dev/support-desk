import { useForm, useWatch } from "react-hook-form";
import toast from "react-hot-toast";
import { LuLoader, LuSend } from "react-icons/lu";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import FormInput from "../../components/forms/FormInput";
import FormSelect from "../../components/forms/FormSelect";
import Panel from "../../components/Panel";
import { commentTypes } from "../../data/Constants";
import useCreateComment from "../../hooks/useCreateComment";
import type { CommentType } from "../../services/api/database.types";

type ChatSenderFormType = {
  text: string;
  type: CommentType;
};

function TicketConversationSender({ ticketId }: { ticketId: string }) {
  const {
    resetField,
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ChatSenderFormType>({ defaultValues: { type: "reply" } });
  const commentType = useWatch({ control, name: "type" });
  const { mutateAsync, isPending, isError, error } = useCreateComment(ticketId);

  const handleFormSubmit = async (data: ChatSenderFormType) => {
    await mutateAsync({
      author_type: "agent",
      content: data.text,
      ticket_id: ticketId,
      type: data.type,
    });
    if (isError) {
      toast.error(error.message);
      return;
    }
    toast.success("پیام شما با موفقیت ارساال شد.");
    resetField("text");
  };

  const COMMENT_TYPE_CN: Record<CommentType, string> = {
    reply: "bg-green-500/25 border-green-500",
    internal_note: "bg-amber-500/25 border-amber-500",
  };

  return (
    <Panel className="border-gray-300! dark:border-gray-700!">
      <form
        className="flex flex-col gap-4"
        onSubmit={handleSubmit(handleFormSubmit)}
      >
        <div className="relative">
          <FormInput
            labelKey="content"
            placeholder="پاسخ به ..."
            className="rounded-full! px-4 py-2"
            {...register("text", {
              required: "متن پیام باید مقدار معتبر داشته باشد!",
            })}
          />
          <PrimaryButton
            className="text-base! rounded-full absolute top-1 left-1"
            disabled={isPending}
          >
            {isPending ? <LuLoader className="animate-spin" /> : <LuSend />}
          </PrimaryButton>
        </div>
        <div className="flex items-center justify-between">
          <FormSelect
            labelKey="commentType"
            label="نوع پیام:"
            direction="row"
            error={errors.type?.message}
            options={[
              { label: "پیام", value: "reply" },
              { label: "یادداشت", value: "internal_note" },
            ]}
            {...register("type", {
              validate: (value) =>
                value === "internal_note" ||
                value === "reply" ||
                "نوع پیام نامعتبر است.",
            })}
          />
          <span
            className={`rounded-full py-1 px-4 text-sm border ${COMMENT_TYPE_CN[commentType]}`}
          >
            {commentTypes[commentType]}
          </span>
        </div>
      </form>
    </Panel>
  );
}

export default TicketConversationSender;
