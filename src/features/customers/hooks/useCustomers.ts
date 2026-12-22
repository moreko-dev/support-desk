import { useQuery } from "@tanstack/react-query";
import { customerQueryKeys } from "../queryKeys";
import { getCustomers, type GetCustomerProps } from "../services/customers";

function useCustomers(filters: GetCustomerProps) {
  return useQuery({
    queryKey: customerQueryKeys.withFilter(filters),
    queryFn: () => getCustomers(filters),
  });
}

export default useCustomers;
