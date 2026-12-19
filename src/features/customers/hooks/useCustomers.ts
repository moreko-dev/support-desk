import { useQuery } from "@tanstack/react-query";
import { customerQueryKeys } from "../queryKeys";
import { getCustomers } from "../services/customers";

function useCustomers() {
  return useQuery({
    queryKey: customerQueryKeys.all,
    queryFn: getCustomers,
  });
}

export default useCustomers;
