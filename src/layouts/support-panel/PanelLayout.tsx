import { Outlet } from "react-router";
import Header from "./Header";
import Sidebar from "./Sidebar";

function PanelLayout() {
  return (
    <div className="p-2 w-full h-dvh grid grid-cols-1 lg:grid-cols-[300px_1fr] grid-rows-[auto_1fr] gap-2">
      <Header />
      <Sidebar />
      <div className="overflow-y-auto">
        <Outlet />
      </div>
    </div>
  );
}

export default PanelLayout;
