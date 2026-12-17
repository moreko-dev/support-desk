import { useQuery } from "@tanstack/react-query";
import { ticketsQueryKeys } from "../data/QueryKeys";
import { getTicketById } from "../services/api/tickets";

function useTicket(id?: string) {
  return useQuery({
    queryKey: ticketsQueryKeys.single(id),
    queryFn: () => getTicketById(id),
    enabled: !!id,
  });
}

export default useTicket;
