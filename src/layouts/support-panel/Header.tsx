import { Activity, useState } from "react";
import { LuLoader, LuLogOut, LuMenu, LuMoon, LuSun } from "react-icons/lu";
import { useNavigate } from "react-router";
import Modal from "../../components/Modal";
import Panel from "../../components/Panel";
import DangerButton from "../../components/buttons/DangerButton";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import RegularButton from "../../components/buttons/RegularButton";
import useAuth from "../../hooks/useAuth";
import useTheme from "../../hooks/useTheme";
import Sidebar from "./Sidebar";

function Header() {
  return (
    <Panel className="col-span-2 flex gap-4 items-center">
      <div className="lg:hidden">
        <ToggleMobileMenu />
      </div>
      <div className="flex-1">
        <h1 className="text-xl mb-1 line-clamp-1">پنل مدیریت مشتریان</h1>
        <p className="text-sm text-gray-800 dark:text-gray-300 line-clamp-1">
          پنل مدیریت درخواست‌های مشتریان
        </p>
      </div>
      <div className="flex gap-2">
        <ToggleThemeButton />
        <SignoutButton />
      </div>
    </Panel>
  );
}

function SignoutButton() {
  const { signOut } = useAuth();
  const [loading, setLoading] = useState(false);
  const [modalShow, setModalShow] = useState(false);
  const navigate = useNavigate();

  const handleSignout = async () => {
    setLoading(true);
    await signOut();
    setLoading(false);
    navigate("/auth");
  };

  return (
    <>
      <DangerButton
        onClick={() => setModalShow(true)}
        className="rounded-full!"
      >
        <LuLogOut />
      </DangerButton>
      {modalShow && (
        <Modal
          title="خروج از حساب"
          onClose={() => setModalShow(false)}
          onSubmit={handleSignout}
          Actions={({ onClose, onSubmit }) => {
            return (
              <>
                <DangerButton
                  className="text-base! px-4! flex gap-2 items-center"
                  onClick={onSubmit}
                  disabled={loading}
                >
                  {loading && <LuLoader className="animate-spin" />}خروج
                </DangerButton>
                <RegularButton className="text-base! px-4!" onClick={onClose}>
                  انصراف
                </RegularButton>
              </>
            );
          }}
        >
          <p className="text-gray-800 dark:text-gray-200">
            آیا از خروج از حساب مطمئن هستید؟
          </p>
        </Modal>
      )}
    </>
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
