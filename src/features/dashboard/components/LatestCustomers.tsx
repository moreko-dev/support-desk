import { RiArrowLeftUpLine } from "react-icons/ri";
import { Link } from "react-router";
import ErrorComponent from "../../../components/shared/ErrorComponent";
import LoadingComponent from "../../../components/shared/LoadingComponent";
import Panel from "../../../components/ui/Panel";
import CustomerListItem from "../../customers/components/CustomerListItem";
import useCustomers from "../../customers/hooks/useCustomers";

function LatestCustomers() {
  const {
    data: result,
    isLoading,
    isError,
    error,
  } = useCustomers({ page: 1, pageCount: 5 });
  const { data: customers } = result ?? {};

  return (
    <Panel>
      <div className="border-b border-gray-200 dark:border-gray-800 pb-2 mb-2 flex items-center justify-between gap-2">
        <h3 className="text-xl font-bold">آخرین مشتریان</h3>
        <Link
          to="/customers"
          className="flex gap-1 items-center transition-colors duration-200 hover:text-sky-500"
        >
          مشاهده‌ی همه
          <RiArrowLeftUpLine />
        </Link>
      </div>
      <div className="w-full flex flex-col gap-1">
        {isLoading ? (
          <LoadingComponent />
        ) : isError ? (
          <ErrorComponent error={error} />
        ) : !customers || customers.length === 0 ? (
          <div className="flex items-center justify-center">
            <span className="select-none text-gray-500">
              شما هیچ مشتری‌ای ندارید!
            </span>
          </div>
        ) : (
          customers.map((customer, index) => (
            <CustomerListItem
              key={customer.id}
              customer={customer}
              index={index}
              compact
            />
          ))
        )}
      </div>
    </Panel>
  );
}

export default LatestCustomers;
