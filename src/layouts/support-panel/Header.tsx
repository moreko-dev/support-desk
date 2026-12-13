import { Activity, useState } from "react";
import { LuMenu, LuMoon, LuSun } from "react-icons/lu";
import Panel from "../../components/Panel";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import RegularButton from "../../components/buttons/RegularButton";
import useTheme from "../../hooks/useTheme";
import Sidebar from "./Sidebar";

function Header() {
  return (
    <Panel className="col-span-2 flex gap-4 items-center">
      <div className="lg:hidden">
        <ToggleMobileMenu />
      </div>
      <div className="flex-1">
        <h1 className="text-xl mb-1">پنل مدیریت مشتریان</h1>
        <p className="text-sm text-gray-800 dark:text-gray-300">
          پنل مدیریت درخواست‌های مشتریان
        </p>
      </div>
      <div className="flex gap-2">
        <ToggleThemeButton />
      </div>
    </Panel>
  );
}

function ToggleThemeButton() {
  const { theme, toggle } = useTheme();
  return (
    <PrimaryButton onClick={toggle} className="rounded-full!">
      {theme === "light" ? <LuMoon /> : <LuSun />}
    </PrimaryButton>
  );
}

function ToggleMobileMenu() {
  const [mobileMenuShow, setMobileMenuShow] = useState<boolean>(false);

  const hideMenu = () => setMobileMenuShow(false);
  const showMenu = () => setMobileMenuShow(true);

  return (
    <>
      <RegularButton onClick={showMenu}>
        <LuMenu />
      </RegularButton>
      <Activity mode={mobileMenuShow ? "visible" : "hidden"}>
        <Sidebar mobileMenu hideMenu={hideMenu} />
      </Activity>
    </>
  );
}

export default Header;
