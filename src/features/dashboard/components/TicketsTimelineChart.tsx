import Panel from "../../../components/ui/Panel";

function TicketsTimelineCharts() {
  return (
    <Panel>
      <h3 className="text-xl border-b border-gray-200 dark:border-gray-800 pb-2 mb-2">
        نمودار تیکت‌های ثبت‌شده
      </h3>
      <div className="w-full h-100">{/* Chart HERE */}</div>
    </Panel>
  );
}

export default TicketsTimelineCharts;
