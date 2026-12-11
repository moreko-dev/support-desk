import { Outlet } from "react-router";

function PanelLayout() {
  return (
    <div className="w-full h-dvh">
      <Outlet />
    </div>
  );
}

export default PanelLayout;
