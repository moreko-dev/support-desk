import { useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { CgArrowTopLeft } from "react-icons/cg";
import { LuArrowLeft, LuEye, LuLoader, LuPlus } from "react-icons/lu";
import PrimaryButton from "../components/buttons/PrimaryButton";
import FormButton from "../components/forms/FormButton";
import FormInput from "../components/forms/FormInput";
import FormSelect from "../components/forms/FormSelect";
import FormTextarea from "../components/forms/FormTextArea";
import Panel from "../components/Panel";
import CategorySelector from "../feature/add-ticket/CategorySelector";
import CustomerSelector from "../feature/add-ticket/CustomerSelector";
import PageHeader from "../feature/common/PageHeader";
import useCreateTicket from "../hooks/useCreateTicket";
import type {
  TicketPriorityType,
  TicketStatusType,
} from "../services/api/database.types";
import { getPriorityOptions, getStatusOptions } from "../utils/Utils";

interface AddTicketFormType {
  title: string;
  description: string;
  status: TicketStatusType;
  priority: TicketPriorityType;
  categoryId: string | null;
  customerId: string | null;
}

function AddTickets() {
  const statusOptions = useMemo(() => getStatusOptions(false), []);
  const priorityOptions = useMemo(() => getPriorityOptions(false), []);

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AddTicketFormType>({
    defaultValues: { categoryId: null, customerId: null },
  });
  const { mutateAsync, isPending, isError, error } = useCreateTicket();
  const [categoryModalShow, setCategoryModalShow] = useState(false);
  const [customerModalShow, setCustomerModalShow] = useState(false);

  const handleFormSubmit = async (formData: AddTicketFormType) => {
    const { title, description, status, priority, categoryId, customerId } =
      formData;
    await mutateAsync({
      title,
      description,
      status,
      priority,
      category_id: categoryId,
      customer_id: customerId!,
    });
    if (isError) {
      toast.error(error.message);
      return;
    }
    toast.success("تیکت با موفقیت ارسال شد!");
    reset();
  };

  return (
    <div className="flex flex-col gap-2">
      <PageHeader
        Icon={LuPlus}
        title="افزودن تیکت جدید"
        description="از این بخش میتوانید تیکت و درخواست جدید خود را ارسال کنید."
        defaultAction={{
          Icon: LuEye,
          label: "مشاهده‌ی تیکت‌ها",
          to: "/tickets",
        }}
      />
      <Panel>
        <form
          className="flex flex-col gap-4"
          onSubmit={handleSubmit(handleFormSubmit)}
        >
          <FormInput
            isRequired
            labelKey="title"
            label="عنوان درخواست"
            placeholder="مثلا: پرداخت ناموفق"
            error={errors.title?.message}
            {...register("title", {
              required: "عنوان درخواست نامعبتر است.",
            })}
          />
          <FormTextarea
            labelKey="description"
            label="توضیحات درخواست"
            isRequired
            placeholder="مثلا:‌ پرداخت ناموفق در زمان خرید پلن VIP وب‌سایت"
            error={errors.description?.message}
            {...register("description", {
              required: "توضیحات درخواست نامعتبر است.",
            })}
          />
          <div className="flex max-sm:flex-col gap-4">
            <FormSelect
              isRequired
              labelKey="status"
              label="وضعیت درخواست"
              options={statusOptions}
              error={errors.status?.message}
              {...register("status", {
                required: "وضعیت درخواست نامعتبر است.",
              })}
            />
            <FormSelect
              isRequired
              labelKey="priority"
              label="اولویت درخواست"
              options={priorityOptions}
              error={errors.priority?.message}
              {...register("priority", {
                required: "اولویت درخواست نامعتبر است.",
              })}
            />
          </div>
          <div className="flex max-sm:flex-col gap-4">
            <FormButton
              labelKey="category"
              label="انتخاب دسته‌بندی"
              onClick={() => setCategoryModalShow(true)}
              error={errors.categoryId?.message}
            >
              <CgArrowTopLeft />
            </FormButton>
            <FormButton
              labelKey="customer"
              label="انتخاب مشتریان"
              onClick={() => setCustomerModalShow(true)}
              error={errors.customerId?.message}
            >
              <CgArrowTopLeft />
            </FormButton>
          </div>
          <PrimaryButton
            className="text-base! w-full! flex gap-2 items-center justify-center"
            disabled={isPending}
          >
            ثبت تیکت
            {isPending ? (
              <LuLoader className="animate-spin" />
            ) : (
              <LuArrowLeft />
            )}
          </PrimaryButton>
        </form>
        <Controller
          name="categoryId"
          control={control}
          rules={{
            required: "انتخاب دسته‌بندی الزامی است!",
          }}
          render={({ field }) => (
            <CategorySelector
              value={field.value}
              onChange={field.onChange}
              hideModal={() => setCategoryModalShow(false)}
              isOpen={categoryModalShow}
            />
          )}
        />
        <Controller
          name="customerId"
          control={control}
          rules={{
            required: "انتخاب مشتری الزامی است!",
          }}
          render={({ field }) => (
            <CustomerSelector
              value={field.value}
              onChange={field.onChange}
              hideModal={() => setCustomerModalShow(false)}
              isOpen={customerModalShow}
            />
          )}
        />
      </Panel>
    </div>
  );
}

export default AddTickets;
