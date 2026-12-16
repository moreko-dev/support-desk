import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCustomer } from "../services/api/customers";

function useCreateCustomer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createCustomer,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["customers"],
      });
    },
  });
}

export default useCreateCustomer;
