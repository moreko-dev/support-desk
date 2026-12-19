import { useQuery } from "@tanstack/react-query";
import { ticketsQueryKeys } from "../queryKeys";
import { getTicketById } from "../services/tickets";

function useTicket(id?: string) {
  return useQuery({
    queryKey: ticketsQueryKeys.single(id),
    queryFn: () => getTicketById(id),
    enabled: !!id,
  });
}

export default useTicket;
