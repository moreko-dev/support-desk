import { Controller, useForm, useWatch } from "react-hook-form";
import toast from "react-hot-toast";
import { LuLoader, LuSend, LuX } from "react-icons/lu";
import { DangerButton, PrimaryButton } from "../../../components/ui/Buttons";
import { FormInput, FormSelect } from "../../../components/ui/Forms";
import Panel from "../../../components/ui/Panel";
import { commentTypes } from "../../../constants/Constants";
import type { CommentType } from "../../../lib/supabase/database.types";
import { formatBytes } from "../../../utils/Utils";
import useCreateComment from "../../comments/hooks/useCreateComment";
import AttachFileButton from "./AttachFileButton";

type ChatSenderFormType = {
  text: string;
  type: CommentType;
  files: { id: string; file: File }[];
};

function TicketConversationSender({ ticketId }: { ticketId: string }) {
  const {
    resetField,
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ChatSenderFormType>({
    defaultValues: { type: "reply", files: [] },
  });
  const commentType = useWatch({ control, name: "type" });
  const selectedFiles = useWatch({ control, name: "files" });
  const { mutateAsync, isPending, isError, error } = useCreateComment(
    selectedFiles.map((item) => item.file),
    ticketId,
  );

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
    toast.success("پیام شما با موفقیت ارسال شد.");
    resetField("text");
    resetField("files");
  };

  const COMMENT_TYPE_CN: Record<CommentType, string> = {
    reply: "bg-green-500/25 border-green-500",
    internal_note: "bg-amber-500/25 border-amber-500",
  };

  return (
    <Panel className="border-gray-300! dark:border-gray-700! flex flex-col gap-2">
      <Controller
        name="files"
        control={control}
        render={({ field }) => (
          <SelectedFilesList
            files={field.value}
            onChange={(values: ChatSenderFormType["files"]) =>
              field.onChange(values)
            }
          />
        )}
      />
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
          <div className="absolute top-1 left-1 flex gap-1">
            <Controller
              name="files"
              control={control}
              render={({ field }) => (
                <AttachFileButton
                  onChange={(file: File) =>
                    field.onChange([
                      ...field.value,
                      { id: crypto.randomUUID(), file },
                    ])
                  }
                />
              )}
            />
            <PrimaryButton
              className="text-base! rounded-full"
              disabled={isPending}
            >
              {isPending ? <LuLoader className="animate-spin" /> : <LuSend />}
            </PrimaryButton>
          </div>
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

function SelectedFilesList({
  files,
  onChange,
}: {
  files: ChatSenderFormType["files"];
  onChange: (values: ChatSenderFormType["files"]) => void;
}) {
  const handleRemoveFile = (id: string) => {
    const index = files.findIndex((item) => item.id === id);
    onChange(files.toSpliced(index, 1));
  };

  return (
    <div className="flex flex-row-reverse gap-2 flex-nowrap ">
      {files.map((item) => (
        <div
          key={item.id}
          className="relative w-50 p-2 flex flex-col gap-2 rounded bg-gray-200 dark:bg-gray-800"
          dir="ltr"
        >
          <span className="font-bold truncate text-amber-500">
            {item.file.name}
          </span>
          <span className="text-sm text-gray-500 truncate">
            {formatBytes(item.file.size)} | {item.file.type}
          </span>
          <DangerButton
            className="absolute top-0 right-0 translate-x-[50%] translate-y-[-50%] z-1 text-sm! rounded-full p-1! scale-90"
            onClick={() => handleRemoveFile(item.id)}
          >
            <LuX />
          </DangerButton>
        </div>
      ))}
    </div>
  );
}

export default TicketConversationSender;
