import CustomersTimelineCharts from "../features/dashboard/components/CustomersTimelineCharts";
import LatestCustomers from "../features/dashboard/components/LatestCustomers";
import LatestTickets from "../features/dashboard/components/LatestTickets";
import OverallStatistics from "../features/dashboard/components/OverallStatistics";
import TicketsTimelineCharts from "../features/dashboard/components/TicketsTimelineChart";

function Dashboard() {
  return (
    <div className="@container flex flex-col gap-2">
      <OverallStatistics />
      <div className="w-full flex flex-col @5xl:flex-row gap-2 [&>div]:flex-1">
        <TicketsTimelineCharts />
        <CustomersTimelineCharts />
      </div>
      <div className="w-full flex flex-col @5xl:flex-row gap-2 [&>div]:flex-1">
        <LatestCustomers />
        <LatestTickets />
      </div>
    </div>
  );
}

export default Dashboard;
