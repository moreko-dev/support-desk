import type { IconType } from "react-icons";
import { LuLayoutDashboard, LuTickets, LuUserRound, LuX } from "react-icons/lu";
import { NavLink } from "react-router";
import Panel from "../../components/Panel";
import GhostButton from "../../components/buttons/GhostButton";
import SidebarLink from "../../components/buttons/SidebarLink";

type SidebarLinkType = {
  Icon: IconType;
  label: string;
  to: string;
};

const sidebarLinks: SidebarLinkType[] = [
  {
    Icon: LuLayoutDashboard,
    label: "داشبورد",
    to: "/",
  },
  {
    Icon: LuUserRound,
    label: "مشتریان",
    to: "/customer",
  },
  {
    Icon: LuTickets,
    label: "تیکت‌ها",
    to: "/tickets",
  },
];

function Sidebar({
  mobileMenu,
  hideMenu,
}: {
  mobileMenu?: boolean;
  hideMenu?: () => void;
}) {
  return (
    <>
      {mobileMenu && (
        <div
          className="fixed inset-0 z-1 bg-black/75 backdrop-blur-xs"
          onClick={hideMenu}
        ></div>
      )}
      <Panel
        className={`${mobileMenu ? "fixed top-0 bottom-0 right-0 z-2 rounded-none! max-w-75 w-full rounded-l!" : "max-lg:hidden"}`}
      >
        {mobileMenu && (
          <div className="flex justify-end mb-4">
            <GhostButton onClick={hideMenu}>
              <LuX />
            </GhostButton>
          </div>
        )}
        <div className="flex flex-col gap-2">
          {sidebarLinks.map((item) => (
            <SidebarItem {...item} />
          ))}
        </div>
      </Panel>
    </>
  );
}

function SidebarItem({ Icon, label, to }: SidebarLinkType) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `${isActive ? "pointer-events-none [&>*:first-child]:bg-gray-200/50! [&>*:first-child]:dark:bg-gray-800/50! [&>*:first-child>*]:-translate-x-1 [&>*:first-child>*]:text-amber-600! [&>*:first-child>*]:dark:text-amber-400!" : ""}`
      }
    >
      <SidebarLink className="flex gap-1 items-center w-full py-1!">
        <Icon />
        <span>{label}</span>
      </SidebarLink>
    </NavLink>
  );
}

export default Sidebar;
