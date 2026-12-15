import { useQuery } from "@tanstack/react-query";
import { getCustomers } from "../services/api/customers";

function useCustomer() {
  return useQuery({
    queryKey: ["customers"],
    queryFn: getCustomers,
  });
}

export default useCustomer;
