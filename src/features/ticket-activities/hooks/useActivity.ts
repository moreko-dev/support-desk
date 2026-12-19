import { useQuery } from "@tanstack/react-query";
import { ticketsQueryKeys } from "../../tickets/queryKeys";
import { activityQueryKeys } from "../queryKeys";
import {
  getTicketActivitiesById,
  getTicketActivitiesByTicketId,
} from "../services/ticketActivities";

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
