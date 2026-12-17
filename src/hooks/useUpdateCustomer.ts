import { useMutation, useQueryClient } from "@tanstack/react-query";
import { customerQueryKeys } from "../data/QueryKeys";
import { updateCustomer } from "../services/api/customers";
import type { PostableCustomer } from "../types/Types";

type UpdateCustomerVariables = {
  id: string;
  payload: Partial<PostableCustomer>;
};

function useUpdateCustomer() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: UpdateCustomerVariables) =>
      updateCustomer(id, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: customerQueryKeys.all,
      });
      queryClient.invalidateQueries({
        queryKey: customerQueryKeys.single(variables.id),
      });
    },
  });
}

export default useUpdateCustomer;
