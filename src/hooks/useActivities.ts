import { useQuery } from "@tanstack/react-query";
import { getTicketActivities } from "../services/api/ticketActivities";

function useActivities() {
  return useQuery({
    queryKey: ["activities"],
    queryFn: getTicketActivities,
  });
}

export default useActivities;
