import { useQuery } from "@tanstack/react-query";
import { activityQueryKeys } from "../data/QueryKeys";
import { getTicketActivities } from "../services/api/ticketActivities";

function useActivities() {
  return useQuery({
    queryKey: activityQueryKeys.all,
    queryFn: getTicketActivities,
  });
}

export default useActivities;
