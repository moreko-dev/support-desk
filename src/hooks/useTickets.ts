import { useQuery } from "@tanstack/react-query";
import { getTickets } from "../services/api/tickets";

function useTicket() {
  return useQuery({
    queryKey: ["tickets"],
    queryFn: getTickets,
  });
}

export default useTicket;
