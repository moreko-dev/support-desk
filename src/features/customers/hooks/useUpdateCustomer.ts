import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { PostableCustomer } from "../../../types/api.types";
import { customerQueryKeys } from "../queryKeys";
import { updateCustomer } from "../services/customers";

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
