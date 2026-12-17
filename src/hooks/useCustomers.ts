import { useQuery } from "@tanstack/react-query";
import { customerQueryKeys } from "../data/QueryKeys";
import { getCustomers } from "../services/api/customers";

function useCustomers() {
  return useQuery({
    queryKey: customerQueryKeys.all,
    queryFn: getCustomers,
  });
}

export default useCustomers;
