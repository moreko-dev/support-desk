import type { IconType } from "react-icons";
import { BiCategory } from "react-icons/bi";
import {
  LuActivity,
  LuLayoutDashboard,
  LuPlus,
  LuSettings,
  LuTickets,
  LuUsers,
  LuX,
} from "react-icons/lu";
import { NavLink } from "react-router";
import Panel from "../../components/Panel";
import GhostButton from "../../components/buttons/GhostButton";
import SidebarLink from "../../components/buttons/SidebarLink";

type SidebarLinkType = {
  Icon: IconType;
  label: string;
  to: string;
  end?: boolean;
};

type SidebarLinksType = {
  title: string;
  links: SidebarLinkType[];
};

const sidebarLinks: SidebarLinksType[] = [
  {
    title: "محیط کار",
    links: [
      {
        Icon: LuLayoutDashboard,
        label: "داشبورد",
        to: "/",
      },
    ],
  },
  {
    title: "تیکت‌ها",
    links: [
      {
        Icon: LuPlus,
        label: "افزودن تیکت",
        to: "/tickets/new",
      },
      {
        Icon: LuTickets,
        label: "همه‌ی تیکت‌ها",
        to: "/tickets",
        end: true,
      },
    ],
  },
  {
    title: "دسته‌بندی‌ها",
    links: [
      {
        Icon: LuPlus,
        label: "افزودن دسته‌بندی",
        to: "/categories/new",
      },

      {
        Icon: BiCategory,
        label: "همه‌ی دسته‌بندی‌ها",
        to: "/categories",
        end: true,
      },
    ],
  },
  {
    title: "مشتریان",
    links: [
      { Icon: LuPlus, label: "افزودن مشتری", to: "/customers/new" },
      { Icon: LuUsers, label: "همه‌ی مشتریان", to: "/customers", end: true },
    ],
  },
  {
    title: "فعالیت‌ها",
    links: [{ Icon: LuActivity, label: "همه‌ی فعالیت‌ها", to: "/activities" }],
  },
  {
    title: "سایر",
    links: [
      {
        Icon: LuSettings,
        label: "تنظیمات",
        to: "/settings",
      },
    ],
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
        <div className="flex flex-col gap-4">
          {sidebarLinks.map(({ title, links }, index) => (
            <div key={index} className="flex flex-col gap-1">
              <span className="text-gray-700 dark:text-gray-300 select-none">
                {title}
              </span>
              <div className="ps-2 flex flex-col gap-2">
                {links.map((item, index) => (
                  <SidebarItem key={index} {...item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </>
  );
}

function SidebarItem({ Icon, label, to, end }: SidebarLinkType) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `${isActive ? "pointer-events-none [&>*:first-child]:bg-gray-200/50! [&>*:first-child]:dark:bg-gray-800/50! [&>*:first-child>*]:-translate-x-1 [&>*:first-child>*]:text-amber-600! [&>*:first-child>*]:dark:text-amber-400!" : ""}`
      }
      {...(end && { end: true })}
    >
      <SidebarLink className="flex gap-2 items-center w-full py-1!">
        <Icon />
        <span>{label}</span>
      </SidebarLink>
    </NavLink>
  );
}

export default Sidebar;
