import { useQuery } from "@tanstack/react-query";
import { ticketsQueryKeys } from "../queryKeys";
import { getTickets, type GetTicketsProps } from "../services/tickets";

function useTickets(filters: GetTicketsProps) {
  return useQuery({
    queryKey: ticketsQueryKeys.withFilter(filters),
    queryFn: () => getTickets(filters),
  });
}

export default useTickets;
