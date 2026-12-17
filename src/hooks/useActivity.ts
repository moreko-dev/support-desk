import { useQuery } from "@tanstack/react-query";
import { activityQueryKeys, ticketsQueryKeys } from "../data/QueryKeys";
import {
  getTicketActivitiesById,
  getTicketActivitiesByTicketId,
} from "../services/api/ticketActivities";

function useActivity(id: string) {
  return useQuery({
    queryKey: activityQueryKeys.single(id),
    queryFn: () => getTicketActivitiesById(id),
    enabled: !!id,
  });
}

export function useActivityByTicketId(ticketId: string) {
  return useQuery({
    queryKey: ticketsQueryKeys.activity(ticketId),
    queryFn: () => getTicketActivitiesByTicketId(ticketId),
    enabled: !!ticketId,
  });
}

export default useActivity;
