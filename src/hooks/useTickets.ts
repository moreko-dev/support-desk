import { useQuery } from "@tanstack/react-query";
import { getTickets } from "../services/api/tickets";

function useTickets() {
  return useQuery({
    queryKey: ["tickets"],
    queryFn: getTickets,
  });
}

export default useTickets;
