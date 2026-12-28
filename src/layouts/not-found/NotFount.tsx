import { Link } from "react-router";
import { RegularButton } from "../../components/ui/Buttons";

function NotFound() {
  return (
    <div className="w-full h-dvh flex justify-center items-center flex-col gap-2">
      <span className="block text-6xl text-red-500" dir="ltr">
        &lt;404 /&gt;
      </span>
      <span>صفحه‌ای که به دنبال آن هستید یافت نشد!</span>
      <Link to="/">
        <RegularButton className="text-base! px-10!">بازگشت</RegularButton>
      </Link>
    </div>
  );
}

export default NotFound;
