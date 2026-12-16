import { useState } from "react";
import toast from "react-hot-toast";
import { LuEye, LuLoader, LuPencil, LuTrash2 } from "react-icons/lu";
import { Link } from "react-router";
import DangerButton from "../../components/buttons/DangerButton";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import RegularButton from "../../components/buttons/RegularButton";
import Modal from "../../components/Modal";
import Panel from "../../components/Panel";
import useDeletetCategory from "../../hooks/useDeleteCategory";
import type { Category } from "../../types/Types";
import { convertDate2Persian, copy2Clipboard } from "../../utils/Utils";
import CopiableField from "../common/CopiableField";

function CategoryListItem({
  category,
  index,
}: {
  category: Category;
  index: number;
}) {
  const normalizedIndex = (index + 1).toLocaleString("fa");
  const normalizedCreateAt = convertDate2Persian(category.created_at, true);

  const [deleteModalShow, setDeleteModalShow] = useState(false);
  const [viewModalShow, setViewModalShow] = useState(false);
  const { mutateAsync, isPending, isError, error } = useDeletetCategory();

  const handleCategoryDelete = async () => {
    await mutateAsync(category.id);
    if (isError) {
      toast.error(error.message);
      return;
    }
    toast.success("دسته‌بندی با موفقیت حذف شد.");
    setDeleteModalShow(false);
  };

  const copyId = async () => {
    await copy2Clipboard(category.id);
    toast.success("شناسه کپی شد!");
  };

  return (
    <Panel className="flex flex-col gap-2" hoverable>
      <div className="flex gap-4 items-center">
        <span className="text-xl text-gray-700 dark:text-gray-300">
          #{normalizedIndex}
        </span>
        <div className="flex flex-col gap-1">
          <span className="text-lg font-bold text-sky-600 dark:text-sky-400">
            {category.name}
          </span>
          <span className="text-sm text-gray-500 truncate">
            {category.description}
          </span>
        </div>
      </div>
      <div className="flex items-center justify-end gap-2 border-t border-gray-300 dark:border-gray-800 pt-4 mt-2">
        <RegularButton
          className="text-base! p-1!"
          onClick={() => setViewModalShow(true)}
        >
          <LuEye />
        </RegularButton>
        <Link to={`${category.id}/edit`} className="flex">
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
          title="حذف دسته‌بندی"
          onClose={() => setDeleteModalShow(false)}
          onSubmit={handleCategoryDelete}
          Actions={({ onClose, onSubmit }) => {
            return (
              <>
                <DangerButton
                  className="text-base! px-4! flex gap-2 items-center"
                  onClick={onSubmit}
                  disabled={isPending}
                >
                  {isPending && <LuLoader className="animate-spin" />}حذف
                  دسته‌بندی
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
              این عملیات باعث میشود، این دسته‌بندی در همه‌ی بخش‌های برنامه به
              طور نامشخص نمایش داده شود!
            </span>
            <span>
              آیا از حذف دسته‌بندی{" "}
              <span className="px-2 py-1 mx-1 text-sm bg-amber-500 rounded">
                {category.name}
              </span>{" "}
              مطمئن هستید؟
            </span>
          </div>
        </Modal>
      )}
      {viewModalShow && (
        <Modal
          title="جزئیات دسته‌بندی"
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
            <CopiableField value={category.id} copyCallback={copyId} />
            <span>
              دسته‌بندی: <span className="text-sky-500">{category.name}</span>
            </span>
            <span>
              توضیحات:{" "}
              <span className="text-amber-500">
                {category.description ?? "توضیحات ندارد."}
              </span>
            </span>
            <span>
              تاریخ ایجاد:{" "}
              <span className="text-sky-500">{normalizedCreateAt}</span>
            </span>
          </div>
        </Modal>
      )}
    </Panel>
  );
}

export default CategoryListItem;
