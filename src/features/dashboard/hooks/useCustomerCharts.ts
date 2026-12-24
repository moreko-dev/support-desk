import { useQuery } from "@tanstack/react-query";
import type { ChartPeriodType } from "../../../types/api.types";
import { chartQueryKeys } from "../queryKeys";
import { getCustomersChart } from "../services/charts";

function useCustomerCharts(period: ChartPeriodType) {
  return useQuery({
    queryKey: chartQueryKeys.customersChart(period),
    queryFn: () => getCustomersChart(period),
  });
}

export default useCustomerCharts;
