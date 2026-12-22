import { BiCategory } from "react-icons/bi";
import { LuPlus } from "react-icons/lu";
import { useSearchParams } from "react-router";
import ErrorComponent from "../components/shared/ErrorComponent";
import LoadingComponent from "../components/shared/LoadingComponent";
import PageHeader from "../components/shared/PageHeader";
import Panel from "../components/ui/Panel";
import CategoriesPageFilter from "../features/categories/components/CategoriesPageFilter";
import CategoryListItem from "../features/categories/components/CategoryListItem";
import useCategories from "../features/categories/hooks/useCategories";

function Categories() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = Object.fromEntries(searchParams.entries());
  const { data: result, isLoading, isError, error } = useCategories(filters);
  const { data: categories } = result ?? {};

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
      <CategoriesPageFilter setSearchParams={setSearchParams} />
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
          <div className="flex flex-col gap-1">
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
