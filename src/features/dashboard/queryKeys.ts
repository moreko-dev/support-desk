import type { ChartPeriodType } from "../../types/api.types";

export const chartQueryKeys = {
  ticketsChart: (period: ChartPeriodType) => ["tickets-chart", period] as const,
  customersChart: (period: ChartPeriodType) =>
    ["customers-chart", period] as const,
};
