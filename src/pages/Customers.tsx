import { LuPlus, LuUsers } from "react-icons/lu";
import ErrorComponent from "../components/shared/ErrorComponent";
import LoadingComponent from "../components/shared/LoadingComponent";
import PageHeader from "../components/shared/PageHeader";
import Panel from "../components/ui/Panel";
import CustomerListItem from "../features/customers/components/CustomerListItem";
import useCustomers from "../features/customers/hooks/useCustomers";

function Customers() {
  const { data: customers, isLoading, isError, error } = useCustomers();
  return (
    <div className="flex flex-col gap-2">
      <PageHeader
        Icon={LuUsers}
        title="لیست مشتریان"
        description="از این بخش میتوانید لیست مشتریان رو مشاهده کنید و یا مشتریان موجود را حذف یا ویرایش کنید."
        defaultAction={{
          Icon: LuPlus,
          label: "افزودن مشتری",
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
    </div>
  );
}

export default Customers;
