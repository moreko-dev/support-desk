import { supabase } from "../../../lib/supabase/supabaseClient";
import type {
  ChartPeriodResponseType,
  ChartPeriodType,
} from "../../../types/api.types";

export async function getTicketsChart(
  period: ChartPeriodType,
): Promise<ChartPeriodResponseType> {
  const { data, error } = await supabase.rpc("get_ticket_chart", {
    p_period: period,
  });
  if (error) throw error;
  return data;
}

export async function getCustomersChart(
  period: ChartPeriodType,
): Promise<ChartPeriodResponseType> {
  const { data, error } = await supabase.rpc("get_customer_chart", {
    p_period: period,
  });
  if (error) throw error;
  return data;
}
