import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { CgArrowTopLeft } from "react-icons/cg";
import { LuArrowLeft, LuEye, LuPlus } from "react-icons/lu";
import PrimaryButton from "../components/buttons/PrimaryButton";
import FormButton from "../components/forms/FormButton";
import FormInput from "../components/forms/FormInput";
import FormSelect from "../components/forms/FormSelect";
import FormTextarea from "../components/forms/FormTextArea";
import Panel from "../components/Panel";
import PageHeader from "../feature/common/PageHeader";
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
  category: null;
  customer: null;
}

function AddTickets() {
  const statusOptions = useMemo(() => getStatusOptions(), []);
  const priorityOptions = useMemo(() => getPriorityOptions(), []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AddTicketFormType>();

  const handleFormSubmit = () => {};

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
            <FormButton labelKey="category" label="انتخاب دسته‌بندی">
              <CgArrowTopLeft />
            </FormButton>
            <FormButton labelKey="customer" label="انتخاب مشتریان">
              <CgArrowTopLeft />
            </FormButton>
          </div>
          <PrimaryButton className="text-base! w-full! flex gap-2 items-center justify-center">
            ثبت تیکت
            <LuArrowLeft />
          </PrimaryButton>
        </form>
      </Panel>
    </div>
  );
}

export default AddTickets;
