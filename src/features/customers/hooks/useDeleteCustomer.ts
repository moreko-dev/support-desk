import { useMutation, useQueryClient } from "@tanstack/react-query";
import { customerQueryKeys } from "../queryKeys";
import { deleteCustomer } from "../services/customers";

function useDeleteCustomer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteCustomer,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: customerQueryKeys.all,
      });
      queryClient.removeQueries({
        queryKey: customerQueryKeys.single(id),
      });
    },
  });
}

export default useDeleteCustomer;
