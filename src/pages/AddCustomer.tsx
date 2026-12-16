import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { LuEye, LuLoader, LuPlus } from "react-icons/lu";
import PrimaryButton from "../components/buttons/PrimaryButton";
import FormInput from "../components/forms/FormInput";
import Panel from "../components/Panel";
import PageHeader from "../feature/common/PageHeader";
import useCreateCustomer from "../hooks/useCreateCustomer";
import type { PostableCustomer } from "../types/Types";

function AddCustomer() {
  const {
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PostableCustomer>();
  const { mutateAsync, isPending, isError, error } = useCreateCustomer();

  const handleFormSubmit = async (data: PostableCustomer) => {
    data = { ...data, ...(data.phone === "" && { phone: null }) };
    await mutateAsync({ ...data });
    if (isError) {
      toast.error(error.message);
      return;
    }
    toast.success("مشتری جدید با موفقیت اضافه شد.");
    reset();
  };

  return (
    <div className="flex flex-col gap-2">
      <PageHeader
        Icon={LuPlus}
        title="افزودن مشتری جدید"
        description="شما میتوانید از این بخش مشتری و یا کاربر جدید ثبت کنید."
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
            disabled={isPending}
          >
            {isPending ? <LuLoader className="animate-spin" /> : <LuPlus />}
            افزودن مشتری
          </PrimaryButton>
        </form>
      </Panel>
    </div>
  );
}

export default AddCustomer;
