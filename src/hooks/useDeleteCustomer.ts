import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCustomer } from "../services/api/customers";

function useDeleteCustomer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteCustomer,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: ["customers"],
      });
      queryClient.removeQueries({
        queryKey: ["customer", id],
      });
    },
  });
}

export default useDeleteCustomer;
