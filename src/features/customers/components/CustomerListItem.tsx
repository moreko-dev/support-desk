import { useState } from "react";
import toast from "react-hot-toast";
import { LuEye, LuLoader, LuPencil, LuTrash2 } from "react-icons/lu";
import { Link } from "react-router";
import CopiableField from "../../../components/shared/CopiableField";
import {
  DangerButton,
  PrimaryButton,
  RegularButton,
} from "../../../components/ui/Buttons";
import Modal from "../../../components/ui/Modal";
import Panel from "../../../components/ui/Panel";
import type { Customer } from "../../../types/api.types";
import {
  convertDate2Persian,
  copy2Clipboard,
  toFA,
} from "../../../utils/Utils";
import useDeleteCustomer from "../hooks/useDeleteCustomer";

function CustomerListItem({
  compact = false,
  customer,
  index,
}: {
  customer: Customer;
  index: number;
  compact?: boolean;
}) {
  const normalizedIndex = toFA(index + 1);
  const normalizedCreatedAt = convertDate2Persian(customer.created_at, true);
  const normalizedPhone = customer.phone ?? "ثبت نشده";

  const [deleteModalShow, setDeleteModalShow] = useState(false);
  const [viewModalShow, setViewModalShow] = useState(false);
  const { mutateAsync, isPending, isError, error } = useDeleteCustomer();

  const handleCustomerDelete = async () => {
    await mutateAsync(customer.id);
    if (isError) {
      toast.error(error.message);
      return;
    }
    toast.success("مشتری و تمامی تیکت‌های مشتری، با موفقیت حذف شدند!");
    setDeleteModalShow(false);
  };

  const copyId = async () => {
    await copy2Clipboard(customer.id);
    toast.success("شناسه کپی شد!");
  };

  const copyEmail = async () => {
    await copy2Clipboard(customer.email);
    toast.success("ایمیل کپی شد!");
  };

  const copyPhone = async () => {
    await copy2Clipboard(normalizedPhone);
    toast.success("شماره تلفن کپی شد!");
  };

  const copyName = async () => {
    await copy2Clipboard(customer.name);
    toast.success("نام کپی شد!");
  };

  return (
    <Panel
      hoverable
      className={`flex gap-2 items-center justify-between ${compact ? "bg-none" : ""}`}
    >
      <div className="flex gap-4 items-center flex-1">
        <span className="text-xl text-gray-700 dark:text-gray-300">
          #{normalizedIndex}
        </span>
        <div className="grid grid-rows-3 gap-1 md:grid-rows-1 md:grid-cols-[150px_1fr_1fr] md:gap-4 flex-1 items-center">
          <span className="text-lg font-bold text-sky-600 dark:text-sky-400 truncate">
            {customer.name}
          </span>
          <span className="text-gray-700 dark:text-gray-300 truncate">
            {customer.email}
          </span>
          {!compact && (
            <span className="text-gray-700 dark:text-gray-300 truncate">
              {customer.phone ?? "ثبت نشده"}
            </span>
          )}
        </div>
      </div>
      <div className="flex items-center justify-end gap-2">
        <RegularButton
          className="text-base! p-1!"
          onClick={() => setViewModalShow(true)}
        >
          <LuEye />
        </RegularButton>
        <Link to={`/customers/${customer.id}/edit`} className="flex">
          <PrimaryButton className="text-base! p-1!">
            <LuPencil />
          </PrimaryButton>
        </Link>
        <DangerButton
          className="text-base! p-1!"
          onClick={() => setDeleteModalShow(true)}
        >
          <LuTrash2 />
        </DangerButton>
      </div>
      {deleteModalShow && (
        <Modal
          title="حذف مشتری"
          onClose={() => setDeleteModalShow(false)}
          onSubmit={handleCustomerDelete}
          Actions={({ onClose, onSubmit }) => {
            return (
              <>
                <DangerButton
                  className="text-base! px-4! flex gap-2 items-center"
                  onClick={onSubmit}
                  disabled={isPending}
                >
                  {isPending && <LuLoader className="animate-spin" />}حذف مشتری
                </DangerButton>
                <RegularButton className="text-base! px-4!" onClick={onClose}>
                  انصراف
                </RegularButton>
              </>
            );
          }}
        >
          <div className="flex flex-col gap-6">
            <span className="text-sm border border-red-500 border-dashed p-2 rounded bg-red-900/25">
              این عملیات باعث میشود، تمامی تیکت‌ها و درخواست‌های مشتری فعلی نیز
              حذف شود!
            </span>
            <span>
              آیا از حذف{" "}
              <span className="px-2 py-1 mx-1 text-sm bg-amber-500 rounded">
                {customer.name}
              </span>{" "}
              مطمئن هستید؟
            </span>
          </div>
        </Modal>
      )}
      {viewModalShow && (
        <Modal
          title="جزئیات مشتری"
          onClose={() => setViewModalShow(false)}
          onSubmit={() => {}}
          Actions={({ onClose }) => {
            return (
              <RegularButton className="text-base! px-4!" onClick={onClose}>
                بستن
              </RegularButton>
            );
          }}
        >
          <div className="flex flex-col gap-2">
            <CopiableField value={customer.id} copyCallback={copyId} />
            <CopiableField value={customer.name} copyCallback={copyName} />
            <CopiableField value={customer.email} copyCallback={copyEmail} />
            <CopiableField value={normalizedPhone} copyCallback={copyPhone} />
            <span>
              تاریخ ایجاد:{" "}
              <span className="text-sky-500">{normalizedCreatedAt}</span>
            </span>
          </div>
        </Modal>
      )}
    </Panel>
  );
}

export default CustomerListItem;
