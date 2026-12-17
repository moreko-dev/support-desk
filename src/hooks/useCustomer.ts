import { useQuery } from "@tanstack/react-query";
import { customerQueryKeys } from "../data/QueryKeys";
import { getCustomerById } from "../services/api/customers";

function useCustomer(id: string) {
  return useQuery({
    queryKey: customerQueryKeys.single(id),
    queryFn: () => getCustomerById(id),
    enabled: !!id,
  });
}

export default useCustomer;
