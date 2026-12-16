import { useQuery } from "@tanstack/react-query";
import { getCustomerById } from "../services/api/customers";

function useCustomer(id: string) {
  return useQuery({
    queryKey: ["customer", id],
    queryFn: () => getCustomerById(id),
    enabled: !!id,
  });
}

export default useCustomer;
