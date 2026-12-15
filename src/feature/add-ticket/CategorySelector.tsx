import { useState } from "react";
import toast from "react-hot-toast";
import { LuLoader } from "react-icons/lu";
import FormRadioGroup from "../../components/forms/FormRadioGroup";
import Modal from "../../components/Modal";
import useCategories from "../../hooks/useCategories";
import ErrorComponent from "../common/ErrorComponent";

interface CategorySelectorProps {
  hideModal: () => void;
  value: string | null;
  onChange: (...event: any[]) => void;
  isOpen: boolean;
}

function CategorySelector({
  hideModal,
  value,
  onChange,
  isOpen,
}: CategorySelectorProps) {
  const { data: categories, isLoading, isError, error } = useCategories();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    value,
  );

  const handleModalSubmit = () => {
    if (!selectedCategory) {
      toast.error("دسته‌بندی‌ای انتخاب نشده است!");
    } else {
      onChange(selectedCategory);
      hideModal();
    }
  };

  if (!isOpen) return null;

  return (
    <Modal
      title="انتخاب دسته‌بندی"
      onClose={hideModal}
      onSubmit={handleModalSubmit}
      cancelButtonText="انصراف"
      submitButtonText="انتخاب دسته‌بندی"
    >
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        دسته‌بندی درخواست خود را انتخاب کنید:
      </p>
      <div>
        {isLoading ? (
          <span className="w-full flex gap-2 items-center justify-center text-sm">
            <LuLoader className="animate-spin" />
            در حال بارگزاری...
          </span>
        ) : isError ? (
          <ErrorComponent error={error} />
        ) : !categories || categories.length === 0 ? (
          <span className="block text-center text-gray-700 dark:text-gray-300">
            دسته‌بندی‌ای یافت نشد!
          </span>
        ) : (
          <form className="max-h-100 overflow-y-auto bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded p-4">
            <FormRadioGroup
              labelKey="category"
              label=""
              name="category"
              options={categories.toReversed().map((category) => ({
                key: category.id,
                label: category.name,
                desc: category.description ?? undefined,
              }))}
              value={selectedCategory!}
              onChange={setSelectedCategory}
            />
          </form>
        )}
      </div>
    </Modal>
  );
}

export default CategorySelector;
