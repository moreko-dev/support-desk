import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import ErrorComponent from "../../../components/shared/ErrorComponent";
import LoadingComponent from "../../../components/shared/LoadingComponent";
import { FormSelect } from "../../../components/ui/Forms";
import Panel from "../../../components/ui/Panel";
import {
  chartsStyleClassnames,
  periodSelectOption,
} from "../../../constants/Constants";
import type { ChartPeriodType } from "../../../types/api.types";
import { persianFormatChartData } from "../../../utils/Utils";
import useCustomerCharts from "../hooks/useCustomerCharts";

function CustomersTimelineCharts() {
  const [period, setPeriod] = useState<ChartPeriodType>("7d");
  const { data, isLoading, isError, error } = useCustomerCharts(period);
  const formattedData = data ? persianFormatChartData(data) : [];

  const handlePeriodSelectInput: React.ChangeEventHandler = (event) => {
    const target = event.currentTarget as HTMLSelectElement;
    setPeriod(target.value as ChartPeriodType);
  };

  return (
    <Panel>
      <div className="border-b border-gray-200 dark:border-gray-800 pb-2 mb-2 flex items-center justify-between gap-2">
        <h3 className="text-xl font-bold">نمودار مشتریان</h3>
        <div>
          <FormSelect
            labelKey="period"
            options={periodSelectOption}
            value={period}
            onChange={handlePeriodSelectInput}
          />
        </div>
      </div>
      <div className="w-full h-100">
        {isLoading ? (
          <LoadingComponent />
        ) : isError ? (
          <ErrorComponent error={error} />
        ) : (
          <ResponsiveContainer
            width="100%"
            height="100%"
            className={chartsStyleClassnames}
          >
            <AreaChart data={formattedData}>
              <defs>
                <linearGradient id="ticketGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="currentColor"
                    stopOpacity={0.3}
                  />
                  <stop offset="95%" stopColor="currentColor" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="date"
                angle={-45}
                textAnchor="start"
                height={100}
              />
              <YAxis textAnchor="start" width="auto" allowDecimals={false} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="total"
                stroke="currentColor"
                fill="url(#ticketGradient)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </Panel>
  );
}

export default CustomersTimelineCharts;
