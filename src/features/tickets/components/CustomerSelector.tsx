import { useState } from "react";
import toast from "react-hot-toast";
import { LuLoader } from "react-icons/lu";
import ErrorComponent from "../../../components/shared/ErrorComponent";
import { FormRadioGroup } from "../../../components/ui/Forms";
import Modal from "../../../components/ui/Modal";
import useCustomers from "../../customers/hooks/useCustomers";

interface CustomerSelectorProps {
  hideModal: () => void;
  value: string | null;
  onChange: (...event: unknown[]) => void;
  isOpen: boolean;
}

function CustomerSelector({
  hideModal,
  value,
  onChange,
  isOpen,
}: CustomerSelectorProps) {
  const { data: result, isLoading, isError, error } = useCustomers({});
  const { data: customers } = result ?? {};
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(
    value,
  );

  const handleModalSubmit = () => {
    if (!selectedCustomer) {
      toast.error("مشتری‌ای انتخاب نشده است!");
    } else {
      onChange(selectedCustomer);
      hideModal();
    }
  };

  if (!isOpen) return null;

  return (
    <Modal
      title="انتخاب مشتری"
      onClose={hideModal}
      onSubmit={handleModalSubmit}
      cancelButtonText="انصراف"
      submitButtonText="انتخاب مشتری"
    >
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        درخواست را به چه کسی ارسال میکنید؟
      </p>
      <div>
        {isLoading ? (
          <span className="w-full flex gap-2 items-center justify-center text-sm">
            <LuLoader className="animate-spin" />
            در حال بارگزاری...
          </span>
        ) : isError ? (
          <ErrorComponent error={error} />
        ) : !customers || customers.length === 0 ? (
          <span className="block text-center text-gray-700 dark:text-gray-300">
            مشتری‌ای یافت نشد!
          </span>
        ) : (
          <form className="max-h-100 overflow-y-auto bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded p-4">
            <FormRadioGroup
              labelKey="customer"
              name="customer"
              options={customers.map((customer) => ({
                key: customer.id,
                label: customer.name,
              }))}
              value={selectedCustomer!}
              onChange={setSelectedCustomer}
            />
          </form>
        )}
      </div>
    </Modal>
  );
}

export default CustomerSelector;
