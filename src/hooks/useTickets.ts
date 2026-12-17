import { useQuery } from "@tanstack/react-query";
import { ticketsQueryKeys } from "../data/QueryKeys";
import { getTickets } from "../services/api/tickets";

function useTickets() {
  return useQuery({
    queryKey: ticketsQueryKeys.all,
    queryFn: getTickets,
  });
}

export default useTickets;
