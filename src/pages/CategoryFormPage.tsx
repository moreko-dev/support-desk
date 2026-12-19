import { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { LuEye, LuLoader, LuPencil, LuPlus } from "react-icons/lu";
import ErrorComponent from "../components/shared/ErrorComponent";
import LoadingComponent from "../components/shared/LoadingComponent";
import PageHeader from "../components/shared/PageHeader";
import { PrimaryButton } from "../components/ui/Buttons";
import { FormInput, FormTextarea } from "../components/ui/Forms";
import Panel from "../components/ui/Panel";
import useCategory from "../features/categories/hooks/useCategory";
import useCreateCategory from "../features/categories/hooks/useCreateCategory";
import useUpdateCategory from "../features/categories/hooks/useUpdateCategory";
import usePage from "../hooks/usePage";
import type { PostableCategory } from "../types/api.types";

function CategoryFormPage() {
  const {
    isEditPage,
    params: { categoryId },
  } = usePage();

  const {
    data: currentCategory,
    isLoading: isDataLoading,
    isError: isDataError,
    error: dataError,
  } = useCategory(categoryId);

  const { mutateAsync: createCategory, isPending: isCreatePending } =
    useCreateCategory();

  const { mutateAsync: updateCategory, isPending: isUpdatePending } =
    useUpdateCategory();

  const {
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PostableCategory>({
    defaultValues: { description: "", name: "" },
  });

  useEffect(() => {
    if (currentCategory) {
      reset({
        description: currentCategory.description,
        name: currentCategory.name,
      });
    }
  }, [currentCategory, reset]);

  const handleFormSubmit = async (data: PostableCategory) => {
    try {
      if (isEditPage) {
        if (!categoryId) {
          toast.error("شناسه‌ی دسته‌بندی یافت نشد!");
          return;
        }
        await updateCategory({ id: categoryId, payload: { ...data } });
        toast.success("دسته‌بندی با موفقیت ویرایش شد.");
      } else {
        await createCategory({ ...data });
        toast.success("دسته‌بندی با موفقیت اضافه شد.");
        reset();
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "خطایی رخ داده است.",
      );
    }
  };

  if (isEditPage) {
    if (isDataLoading) {
      return <LoadingComponent />;
    }
    if (isDataError) {
      return <ErrorComponent error={dataError} />;
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <PageHeader
        Icon={isEditPage ? LuPencil : LuPlus}
        title={isEditPage ? "ویرایش دسته‌بندی" : "افزودن دسته‌بندی جدید"}
        description={
          isEditPage
            ? "شما میتوانید در این بخش دسته‌بندی انتخاب شده را ویرایش کنید."
            : "در این بخش میتوانید دسته‌بندی جدید برای درخواست‌های خود ثبت کنید."
        }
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
            disabled={isEditPage ? isUpdatePending : isCreatePending}
          >
            {(isEditPage ? isUpdatePending : isCreatePending) ? (
              <LuLoader className="animate-spin" />
            ) : (
              <>{isEditPage ? <LuPencil /> : <LuPlus />}</>
            )}
            {isEditPage ? "ویرایش دسته‌بندی" : "افزودن دسته‌بندی"}
          </PrimaryButton>
        </form>
      </Panel>
    </div>
  );
}

export default CategoryFormPage;
