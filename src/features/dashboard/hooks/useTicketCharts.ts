import { useQuery } from "@tanstack/react-query";
import type { ChartPeriodType } from "../../../types/api.types";
import { chartQueryKeys } from "../queryKeys";
import { getTicketsChart } from "../services/charts";

function useTicketCharts(period: ChartPeriodType) {
  return useQuery({
    queryKey: chartQueryKeys.ticketsChart(period),
    queryFn: () => getTicketsChart(period),
  });
}

export default useTicketCharts;
