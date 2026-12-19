import { useQuery } from "@tanstack/react-query";
import { activityQueryKeys } from "../queryKeys";
import { getTicketActivities } from "../services/ticketActivities";

function useActivities() {
  return useQuery({
    queryKey: activityQueryKeys.all,
    queryFn: getTicketActivities,
  });
}

export default useActivities;
