import OverallStatistics from "../features/dashboard/components/OverallStatistics";
import TicketsTimelineCharts from "../features/dashboard/components/TicketsTimelineChart";

function Dashboard() {
  return (
    <div className="flex flex-col gap-2">
      <OverallStatistics />
      <TicketsTimelineCharts />
    </div>
  );
}

export default Dashboard;
