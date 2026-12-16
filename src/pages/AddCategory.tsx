import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { LuEye, LuLoader, LuPlus } from "react-icons/lu";
import PrimaryButton from "../components/buttons/PrimaryButton";
import FormInput from "../components/forms/FormInput";
import FormTextarea from "../components/forms/FormTextArea";
import Panel from "../components/Panel";
import PageHeader from "../feature/common/PageHeader";
import useCreateCategory from "../hooks/useCreateCategory";
import type { PostableCategory } from "../types/Types";

function AddCategory() {
  const {
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PostableCategory>();
  const { mutateAsync, isPending, isError, error } = useCreateCategory();

  const handleFormSubmit = async (data: PostableCategory) => {
    await mutateAsync({ ...data });
    if (isError) {
      toast.error(error.message);
      return;
    }
    toast.success("دسته‌بندی با موفقیت اضافه شد!");
    reset();
  };

  return (
    <div className="flex flex-col gap-2">
      <PageHeader
        Icon={LuPlus}
        title="افزودن دسته‌بندی جدید"
        description="در این بخش میتوانید دسته‌بندی جدید برای درخواست‌های خود ثبت کنید."
        defaultAction={{
          Icon: LuEye,
          label: "مشاهده‌ی دسته‌بندی‌ها",
          to: "/categories",
        }}
      />
      <Panel>
        <form
          className="flex flex-col gap-4"
          onSubmit={handleSubmit(handleFormSubmit)}
        >
          <FormInput
            isRequired
            labelKey="name"
            label="نام دسته‌بندی:"
            placeholder="مثلا: عمومی"
            error={errors.name?.message}
            {...register("name", {
              required: "نام دسته‌بندی نامعتبر است.",
            })}
          />
          <FormTextarea
            labelKey="description"
            label="توضیحات دسته‌بندی:"
            placeholder="مثلا: درخواست‌های کلی (اختیاری)"
            error={errors.description?.message}
            {...register("description")}
          />
          <PrimaryButton
            className="text-base! w-full! flex gap-2 items-center justify-center"
            disabled={isPending}
          >
            {isPending ? <LuLoader className="animate-spin" /> : <LuPlus />}
            افزودن دسته‌بندی
          </PrimaryButton>
        </form>
      </Panel>
    </div>
  );
}

export default AddCategory;
