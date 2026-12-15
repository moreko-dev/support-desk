import { useQuery } from "@tanstack/react-query";
import { getTicketById } from "../services/api/tickets";

function useTicket(id: string) {
  return useQuery({
    queryKey: ["ticket", id],
    queryFn: () => getTicketById(id),
    enabled: !!id,
  });
}

export default useTicket;
