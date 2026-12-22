import { LuPlus, LuUsers } from "react-icons/lu";
import { useSearchParams } from "react-router";
import ErrorComponent from "../components/shared/ErrorComponent";
import LoadingComponent from "../components/shared/LoadingComponent";
import PageHeader from "../components/shared/PageHeader";
import Pagination from "../components/shared/Pagination";
import Panel from "../components/ui/Panel";
import CustomerListItem from "../features/customers/components/CustomerListItem";
import CustomerPageFilter from "../features/customers/components/CustomerPageFilter";
import useCustomers from "../features/customers/hooks/useCustomers";
import type { GetCustomerProps } from "../features/customers/services/customers";
import { toFA } from "../utils/Utils";

function normalizeFilters(filters: Record<string, string>): GetCustomerProps {
  return {
    ...filters,
    undefinedPhone: filters.undefinedPhone === "true" ? true : false,
  } as GetCustomerProps;
}

function Customers() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = normalizeFilters(Object.fromEntries(searchParams.entries()));
  const { data: result, isLoading, isError, error } = useCustomers(filters);
  const { data: customers, currentPage, totalCount, totalPages } = result ?? {};

  return (
    <div className="flex flex-col gap-2">
      <PageHeader
        Icon={LuUsers}
        title={`لیست مشتریان ${totalCount ? `(${toFA(totalCount)} مورد)` : ""}`}
        description="از این بخش میتوانید لیست مشتریان رو مشاهده کنید و یا مشتریان موجود را حذف یا ویرایش کنید."
        defaultAction={{
          Icon: LuPlus,
          label: "افزودن مشتری",
          to: "new",
        }}
      />
      <CustomerPageFilter setSearchParams={setSearchParams} />
      <div>
        {isLoading ? (
          <Panel className="flex items-center justify-center">
            <LoadingComponent />
          </Panel>
        ) : isError ? (
          <Panel className="flex items-center justify-center">
            <ErrorComponent error={error} />
          </Panel>
        ) : !customers || customers.length === 0 ? (
          <Panel className="flex items-center justify-center">
            <span className="select-none text-gray-500">
              شما هیچ مشتری‌ای ندارید!
            </span>
          </Panel>
        ) : (
          <div className="flex flex-col gap-1">
            {customers.map((customer, index) => (
              <CustomerListItem
                key={customer.id}
                customer={customer}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
      {currentPage && totalPages && (
        <Pagination
          setSearchParams={setSearchParams}
          currentPage={currentPage}
          totalPages={totalPages}
        />
      )}
    </div>
  );
}

export default Customers;
