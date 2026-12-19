import { useQuery } from "@tanstack/react-query";
import { getTickets } from "../services/tickets";
import { ticketsQueryKeys } from "../queryKeys";

function useTickets() {
  return useQuery({
    queryKey: ticketsQueryKeys.all,
    queryFn: getTickets,
  });
}

export default useTickets;
