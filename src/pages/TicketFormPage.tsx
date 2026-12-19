import { useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { CgArrowTopLeft } from "react-icons/cg";
import { LuArrowLeft, LuEye, LuLoader, LuPencil, LuPlus } from "react-icons/lu";
import ErrorComponent from "../components/shared/ErrorComponent";
import LoadingComponent from "../components/shared/LoadingComponent";
import PageHeader from "../components/shared/PageHeader";
import { PrimaryButton } from "../components/ui/Buttons";
import {
  FormButton,
  FormInput,
  FormSelect,
  FormTextarea,
} from "../components/ui/Forms";
import Panel from "../components/ui/Panel";
import CategorySelector from "../features/categories/components/CategorySelector";
import CustomerSelector from "../features/tickets/components/CustomerSelector";
import { useCreateTicketWithComment } from "../features/tickets/hooks/useCreateTicket";
import useTicket from "../features/tickets/hooks/useTicket";
import useUpdateTicket from "../features/tickets/hooks/useUpdateTicket";
import usePage from "../hooks/usePage";
import type { PostableTicket } from "../types/api.types";
import { getPriorityOptions, getStatusOptions } from "../utils/Utils";

type FormTicketType = Omit<PostableTicket, "customer_id"> & {
  customer_id: string | null;
};

function AddTicket() {
  const statusOptions = useMemo(() => getStatusOptions(false), []);
  const priorityOptions = useMemo(() => getPriorityOptions(false), []);

  const {
    isEditPage,
    params: { ticketId },
  } = usePage();

  const {
    data: currentTicket,
    isLoading: isDataLoading,
    isError: isDataError,
    error: dataError,
  } = useTicket(ticketId);

  const { mutateAsync: createTicket, isPending: isCreatePending } =
    useCreateTicketWithComment();

  const { mutateAsync: updateTicket, isPending: isUpdatePending } =
    useUpdateTicket(ticketId);

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormTicketType>({
    defaultValues: {
      category_id: null,
      customer_id: null,
      description: "",
      priority: "low",
      status: "open",
      title: "",
    },
  });

  const [categoryModalShow, setCategoryModalShow] = useState(false);
  const [customerModalShow, setCustomerModalShow] = useState(false);

  useEffect(() => {
    if (currentTicket) {
      reset({
        category_id: currentTicket.category_id,
        customer_id: currentTicket.customer_id,
        description: currentTicket.description,
        priority: currentTicket.priority,
        status: currentTicket.status,
        title: currentTicket.title,
      });
    }
  }, [currentTicket, reset]);

  const handleFormSubmit = async (formData: FormTicketType) => {
    try {
      if (isEditPage) {
        if (!ticketId) {
          toast.error("شناسه‌ی تیکت یافت نشد!");
          return;
        }
        await updateTicket({
          id: ticketId,
          payload: { ...formData } as PostableTicket,
        });
        toast.success("تیکت با موفقیت ویرایش شد.");
      } else {
        await createTicket({
          ticket: { ...formData } as PostableTicket,
          author: "agent",
          description: formData.description,
        });
        toast.success("تیکت با موفقیت اضافه شد.");
        reset();
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "خطایی رخ داده است!",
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
        title={isEditPage ? "ویرایش تیکت" : "افزودن تیکت جدید"}
        description={
          isEditPage
            ? "از این بخش تیکت انتخاب شده را ویرایش کنید."
            : "از این بخش میتوانید تیکت و درخواست جدید خود را ارسال کنید."
        }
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
              error={errors.category_id?.message}
            >
              <CgArrowTopLeft />
            </FormButton>
            <FormButton
              labelKey="customer"
              label="انتخاب مشتریان"
              onClick={() => setCustomerModalShow(true)}
              error={errors.customer_id?.message}
            >
              <CgArrowTopLeft />
            </FormButton>
          </div>
          <PrimaryButton
            className="text-base! w-full! flex gap-2 items-center justify-center"
            disabled={isEditPage ? isUpdatePending : isCreatePending}
          >
            {isEditPage ? "ویرایش تیکت" : "ثبت تیکت"}
            {(isEditPage ? isUpdatePending : isCreatePending) ? (
              <LuLoader className="animate-spin" />
            ) : (
              <LuArrowLeft />
            )}
          </PrimaryButton>
        </form>
        <Controller
          name="category_id"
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
          name="customer_id"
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

export default AddTicket;
