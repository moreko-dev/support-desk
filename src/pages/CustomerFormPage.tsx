import { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { LuEye, LuLoader, LuPencil, LuPlus } from "react-icons/lu";
import ErrorComponent from "../components/shared/ErrorComponent";
import LoadingComponent from "../components/shared/LoadingComponent";
import PageHeader from "../components/shared/PageHeader";
import { PrimaryButton } from "../components/ui/Buttons";
import { FormInput } from "../components/ui/Forms";
import Panel from "../components/ui/Panel";
import useCreateCustomer from "../features/customers/hooks/useCreateCustomer";
import useCustomer from "../features/customers/hooks/useCustomer";
import useUpdateCustomer from "../features/customers/hooks/useUpdateCustomer";
import usePage from "../hooks/usePage";
import type { PostableCustomer } from "../types/api.types";

function CustomerFormPage() {
  const {
    isEditPage,
    params: { customerId },
  } = usePage();

  const {
    data: currentCustomer,
    isLoading: isDataLoading,
    isError: isDataError,
    error: dataError,
  } = useCustomer(customerId);

  const { mutateAsync: createCustomer, isPending: isCreatePending } =
    useCreateCustomer();

  const { mutateAsync: updateCustomer, isError: isUpdatePending } =
    useUpdateCustomer();

  const {
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PostableCustomer>({
    defaultValues: { email: "", name: "", phone: "" },
  });

  useEffect(() => {
    if (currentCustomer) {
      reset({
        email: currentCustomer.email,
        name: currentCustomer.name,
        phone: currentCustomer.phone,
      });
    }
  }, [currentCustomer, reset]);

  const handleFormSubmit = async (data: PostableCustomer) => {
    try {
      data = { ...data, ...(data.phone === "" && { phone: null }) };
      if (isEditPage) {
        if (!customerId) {
          toast.error("شناسه‌ی مشتری یافت نشد!");
          return;
        }
        await updateCustomer({ id: customerId, payload: { ...data } });
        toast.success("مشتری با موفقیت ویرایش شد.");
      } else {
        await createCustomer({ ...data });
        toast.success("مشتری با موفقیت اضافه شد.");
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
        title={isEditPage ? "ویرایش مشتری" : "افزودن مشتری جدید"}
        description={
          isEditPage
            ? "از این بخش میتوانید مشتری انتخاب شده را ویرایش کنید."
            : "شما میتوانید از این بخش مشتری و یا کاربر جدید ثبت کنید."
        }
        defaultAction={{
          Icon: LuEye,
          label: "مشاهده‌ی مشتریان",
          to: "/customers",
        }}
      />
      <Panel>
        <form
          className="flex flex-col gap-4"
          onSubmit={handleSubmit(handleFormSubmit)}
        >
          <FormInput
            isRequired
            labelKey="fullname"
            label="نام کامل:"
            placeholder="مثلا: علی اکبری"
            error={errors.name?.message}
            {...register("name", { required: "نام مشتری نامعتبر است!" })}
          />
          <FormInput
            isRequired
            labelKey="email"
            label="نشانی ایمیل مشتری"
            placeholder="مثلا: test@test.com"
            error={errors.email?.message}
            {...register("email", {
              required: "نشانی ایمیل نامعتبر است.",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "یک ایمیل صحیح وارد کنید.",
              },
            })}
          />
          <FormInput
            labelKey="phone"
            label="شماره تماس"
            placeholder="مثلا: ۰۹۱۲۳۴۵۶۷۸۹ (اختیاری)"
            error={errors.phone?.message}
            {...register("phone", {
              pattern: {
                value: /^09\d{9}$/,
                message: "یک شماره موبایل صحیح وارد کنید.",
              },
            })}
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
            {isEditPage ? "ویرایش مشتری" : "افزودن مشتری"}
          </PrimaryButton>
        </form>
      </Panel>
    </div>
  );
}

export default CustomerFormPage;
