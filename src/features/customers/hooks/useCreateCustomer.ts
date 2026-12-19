import { useMutation, useQueryClient } from "@tanstack/react-query";
import { customerQueryKeys } from "../queryKeys";
import { createCustomer } from "../services/customers";

function useCreateCustomer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createCustomer,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: customerQueryKeys.all,
      });
    },
  });
}

export default useCreateCustomer;
