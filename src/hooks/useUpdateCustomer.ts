import { useMutation, useQueryClient } from "@tanstack/react-query";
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
        queryKey: ["customers"],
      });
      queryClient.invalidateQueries({
        queryKey: ["customer", variables.id],
      });
    },
  });
}

export default useUpdateCustomer;
