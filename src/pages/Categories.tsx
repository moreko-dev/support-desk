import { BiCategory } from "react-icons/bi";
import { LuPlus } from "react-icons/lu";
import Panel from "../components/Panel";
import CategoryListItem from "../feature/categories/CategoryListItem";
import ErrorComponent from "../feature/common/ErrorComponent";
import LoadingComponent from "../feature/common/LoadingComponent";
import PageHeader from "../feature/common/PageHeader";
import useCategories from "../hooks/useCategories";

function Categories() {
  const { data: categories, isLoading, isError, error } = useCategories();

  return (
    <div className="flex flex-col gap-2">
      <PageHeader
        Icon={BiCategory}
        title="لیست دسته‌بندی‌ها"
        description="در این بخش میتوانید دسته‌بندی‌ها را مدیریت کنید و یادسته‌بندی‌های موجود را حذف یا ویرایش کنید."
        defaultAction={{
          Icon: LuPlus,
          label: "افزودن دسته‌بندی",
          to: "new",
        }}
      />
      <div>
        {isLoading ? (
          <Panel className="flex items-center justify-center">
            <LoadingComponent />
          </Panel>
        ) : isError ? (
          <Panel className="flex items-center justify-center">
            <ErrorComponent error={error} />
          </Panel>
        ) : !categories || categories.length === 0 ? (
          <Panel className="flex items-center justify-center">
            <span className="select-none text-gray-500">
              شما هنوز دسته‌بندی‌ای ندارید!
            </span>
          </Panel>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
            {categories.map((category, index) => (
              <CategoryListItem
                key={category.id}
                category={category}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Categories;
