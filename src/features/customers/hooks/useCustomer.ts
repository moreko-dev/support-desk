import { useQuery } from "@tanstack/react-query";
import { customerQueryKeys } from "../queryKeys";
import { getCustomerById } from "../services/customers";

function useCustomer(id?: string) {
  return useQuery({
    queryKey: customerQueryKeys.single(id),
    queryFn: () => getCustomerById(id),
    enabled: !!id,
  });
}

export default useCustomer;
