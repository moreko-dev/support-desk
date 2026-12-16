import { LuPlus, LuUsers } from "react-icons/lu";
import Panel from "../components/Panel";
import ErrorComponent from "../feature/common/ErrorComponent";
import LoadingComponent from "../feature/common/LoadingComponent";
import PageHeader from "../feature/common/PageHeader";
import CustomerListItem from "../feature/customers/CustomerListItem";
import useCustomers from "../hooks/useCustomers";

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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
            {customers.map((customer, index) => (
              <CustomerListItem key={customer.id} customer={customer} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Customers;
