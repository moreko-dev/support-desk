import { useQuery } from "@tanstack/react-query";
import { getTicketActivitiesById } from "../services/api/ticketActivities";

function useActivity(id: string) {
  return useQuery({
    queryKey: ["activity", id],
    queryFn: () => getTicketActivitiesById(id),
    enabled: !!id,
  });
}

export default useActivity;
